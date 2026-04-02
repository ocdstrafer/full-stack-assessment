import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createEvent, updateEvent, getEvent } from '../services/api';
import './CreateEvent.css';

const sdgGoals = [
    { number: 1, title: 'No Poverty', color: '#E5243B' },
    { number: 2, title: 'Zero Hunger', color: '#DDA63A' },
    { number: 3, title: 'Good Health and Well-being', color: '#4C9F38' },
    { number: 4, title: 'Quality Education', color: '#C5192D' },
    { number: 5, title: 'Gender Equality', color: '#FF3A21' },
    { number: 6, title: 'Clean Water and Sanitation', color: '#26BDE2' },
    { number: 7, title: 'Affordable and Clean Energy', color: '#FCC30B' },
    { number: 8, title: 'Decent Work and Economic Growth', color: '#A21942' },
    { number: 9, title: 'Industry, Innovation and Infrastructure', color: '#FD6925' },
    { number: 10, title: 'Reduced Inequalities', color: '#DD1367' },
    { number: 11, title: 'Sustainable Cities and Communities', color: '#FD9D24' },
    { number: 12, title: 'Responsible Consumption and Production', color: '#BF8B2E' },
    { number: 13, title: 'Climate Action', color: '#3F7E44' },
    { number: 14, title: 'Life Below Water', color: '#0A97D9' },
    { number: 15, title: 'Life on Land', color: '#56C02B' },
    { number: 16, title: 'Peace, Justice and Strong Institutions', color: '#00689D' },
    { number: 17, title: 'Partnerships for the Goals', color: '#19486A' }
];

const CreateEvent = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = !!id;

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        goalNumber: '',
        date: '',
        time: '',
        location: '',
        organiser: '',
        maxAttendees: 100,
        imageUrl: '',
        status: 'upcoming'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(isEditing);

    useEffect(() => {
        if (isEditing) {
            const fetchEvent = async () => {
                try {
                    const res = await getEvent(id);
                    const ev = res.data;
                    setFormData({
                        title: ev.title || '',
                        description: ev.description || '',
                        goalNumber: ev.goalNumber || '',
                        date: ev.date ? new Date(ev.date).toISOString().split('T')[0] : '',
                        time: ev.time || '',
                        location: ev.location || '',
                        organiser: ev.organiser || '',
                        maxAttendees: ev.maxAttendees || 100,
                        imageUrl: ev.imageUrl || '',
                        status: ev.status || 'upcoming'
                    });
                } catch (err) {
                    setError('Failed to load event data');
                } finally {
                    setFetchLoading(false);
                }
            };
            fetchEvent();
        }
    }, [id, isEditing]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'goalNumber' || name === 'maxAttendees' ? (value === '' ? '' : parseInt(value)) : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.title || !formData.description || !formData.goalNumber || !formData.date || !formData.time || !formData.location || !formData.organiser) {
            return setError('Please fill in all required fields');
        }

        setLoading(true);
        try {
            if (isEditing) {
                await updateEvent(id, formData);
            } else {
                await createEvent(formData);
            }
            navigate('/events');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save event');
        } finally {
            setLoading(false);
        }
    };

    const selectedGoal = sdgGoals.find(g => g.number === formData.goalNumber);

    if (fetchLoading) return <div className="loading-spinner" style={{ paddingTop: '120px' }}><div className="spinner"></div></div>;

    return (
        <div className="create-event-page">
            <div className="container">
                <div className="create-event-card glass-card">
                    <h1>{isEditing ? 'Edit Event' : 'Create New Event'}</h1>
                    <p className="create-subtitle">{isEditing ? 'Update your event details' : 'Organise an event that contributes to the Sustainable Development Goals'}</p>

                    {error && <div className="auth-error">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="title">Event Title *</label>
                            <input id="title" name="title" type="text" className="form-control" placeholder="e.g., Community Clean-Up Day" value={formData.title} onChange={handleChange} required />
                        </div>

                        <div className="form-group">
                            <label htmlFor="description">Description *</label>
                            <textarea id="description" name="description" className="form-control" placeholder="Describe what the event is about, activities planned, and how it relates to the SDG..." value={formData.description} onChange={handleChange} required />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="goalNumber">SDG Goal *</label>
                                <select id="goalNumber" name="goalNumber" className="form-control" value={formData.goalNumber} onChange={handleChange} required>
                                    <option value="">Select a goal</option>
                                    {sdgGoals.map(goal => (
                                        <option key={goal.number} value={goal.number}>
                                            {goal.number}. {goal.title}
                                        </option>
                                    ))}
                                </select>
                                {selectedGoal && (
                                    <div className="selected-goal-preview" style={{ borderColor: selectedGoal.color }}>
                                        <span style={{ color: selectedGoal.color, fontWeight: 800 }}>{selectedGoal.number}</span>
                                        <span>{selectedGoal.title}</span>
                                    </div>
                                )}
                            </div>

                            {isEditing && (
                                <div className="form-group">
                                    <label htmlFor="status">Status</label>
                                    <select id="status" name="status" className="form-control" value={formData.status} onChange={handleChange}>
                                        <option value="upcoming">Upcoming</option>
                                        <option value="ongoing">Ongoing</option>
                                        <option value="completed">Completed</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                </div>
                            )}
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="date">Date *</label>
                                <input id="date" name="date" type="date" className="form-control" value={formData.date} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="time">Time *</label>
                                <input id="time" name="time" type="time" className="form-control" value={formData.time} onChange={handleChange} required />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="location">Location *</label>
                                <input id="location" name="location" type="text" className="form-control" placeholder="e.g., Aberdeen, UK" value={formData.location} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="organiser">Organiser *</label>
                                <input id="organiser" name="organiser" type="text" className="form-control" placeholder="e.g., RGU Sustainability Club" value={formData.organiser} onChange={handleChange} required />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="maxAttendees">Max Attendees</label>
                                <input id="maxAttendees" name="maxAttendees" type="number" className="form-control" min="1" value={formData.maxAttendees} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label htmlFor="imageUrl">Image URL (optional)</label>
                                <input id="imageUrl" name="imageUrl" type="url" className="form-control" placeholder="https://example.com/image.jpg" value={formData.imageUrl} onChange={handleChange} />
                            </div>
                        </div>

                        <div className="form-actions">
                            <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? 'Saving...' : isEditing ? 'Update Event' : 'Create Event'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateEvent;
