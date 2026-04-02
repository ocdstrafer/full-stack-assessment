import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getEvent, registerForEvent, unregisterFromEvent, deleteEvent } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './EventDetail.css';

const sdgColors = {
    1: '#E5243B', 2: '#DDA63A', 3: '#4C9F38', 4: '#C5192D', 5: '#FF3A21',
    6: '#26BDE2', 7: '#FCC30B', 8: '#A21942', 9: '#FD6925', 10: '#DD1367',
    11: '#FD9D24', 12: '#BF8B2E', 13: '#3F7E44', 14: '#0A97D9', 15: '#56C02B',
    16: '#00689D', 17: '#19486A'
};

const sdgTitles = {
    1: 'No Poverty', 2: 'Zero Hunger', 3: 'Good Health and Well-being', 4: 'Quality Education',
    5: 'Gender Equality', 6: 'Clean Water and Sanitation', 7: 'Affordable and Clean Energy',
    8: 'Decent Work and Economic Growth', 9: 'Industry, Innovation and Infrastructure',
    10: 'Reduced Inequalities', 11: 'Sustainable Cities and Communities',
    12: 'Responsible Consumption and Production', 13: 'Climate Action', 14: 'Life Below Water',
    15: 'Life on Land', 16: 'Peace, Justice and Strong Institutions', 17: 'Partnerships for the Goals'
};

const EventDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        fetchEvent();
    }, [id]);

    const fetchEvent = async () => {
        try {
            const res = await getEvent(id);
            setEvent(res.data);
        } catch (err) {
            console.error('Error fetching event:', err);
        } finally {
            setLoading(false);
        }
    };

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const isAttending = event?.attendees?.some(a => a._id === user?.id || a === user?.id);
    const isCreator = event?.createdBy?._id === user?.id || event?.createdBy === user?.id;
    const goalColor = sdgColors[event?.goalNumber] || '#1a73e8';

    const handleRegister = async () => {
        setActionLoading(true);
        try {
            await registerForEvent(id);
            showToast('Successfully registered for the event!');
            fetchEvent();
        } catch (err) {
            showToast(err.response?.data?.message || 'Registration failed', 'error');
        } finally {
            setActionLoading(false);
        }
    };

    const handleUnregister = async () => {
        setActionLoading(true);
        try {
            await unregisterFromEvent(id);
            showToast('Unregistered from the event');
            fetchEvent();
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to unregister', 'error');
        } finally {
            setActionLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this event?')) return;
        try {
            await deleteEvent(id);
            navigate('/events');
        } catch (err) {
            showToast(err.response?.data?.message || 'Failed to delete event', 'error');
        }
    };

    if (loading) return <div className="loading-spinner" style={{ paddingTop: '120px' }}><div className="spinner"></div></div>;
    if (!event) return <div className="events-page"><div className="container"><div className="empty-state"><h3>Event not found</h3><Link to="/events" className="btn btn-primary">Back to Events</Link></div></div></div>;

    const eventDate = new Date(event.date);
    const attendeeCount = event.attendees?.length || 0;

    return (
        <div className="event-detail-page">
            {toast && (
                <div className="toast-container">
                    <div className={`toast toast-${toast.type}`}>{toast.message}</div>
                </div>
            )}

            <div className="event-detail-hero" style={{ '--event-color': goalColor }}>
                <div className="container">
                    <Link to="/events" className="back-link">← Back to Events</Link>
                    <div className="event-detail-header">
                        <div>
                            <div className="event-badges">
                                <span className={`badge badge-${event.status}`}>{event.status}</span>
                                <span className="sdg-badge" style={{ background: goalColor }}>
                                    SDG {event.goalNumber}: {sdgTitles[event.goalNumber]}
                                </span>
                            </div>
                            <h1>{event.title}</h1>
                        </div>
                        {isCreator && isAuthenticated && (
                            <div className="creator-actions">
                                <Link to={`/edit-event/${event._id}`} className="btn btn-secondary btn-sm">✏️ Edit</Link>
                                <button className="btn btn-danger btn-sm" onClick={handleDelete}>🗑 Delete</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="container event-detail-body">
                <div className="event-detail-grid">
                    <div className="event-detail-main">
                        <div className="glass-card">
                            <h2>About this Event</h2>
                            <p className="event-description">{event.description}</p>
                        </div>

                        <div className="glass-card">
                            <h2>Attendees ({attendeeCount}/{event.maxAttendees})</h2>
                            <div className="attendee-bar-large">
                                <div className="attendee-fill-large" style={{ width: `${(attendeeCount / event.maxAttendees) * 100}%`, background: goalColor }}></div>
                            </div>
                            {event.attendees?.length > 0 ? (
                                <div className="attendee-list">
                                    {event.attendees.map((attendee, i) => (
                                        <div key={i} className="attendee-item">
                                            <div className="attendee-avatar" style={{ background: goalColor }}>
                                                {(attendee.name || 'U')[0].toUpperCase()}
                                            </div>
                                            <span>{attendee.name || attendee.email || 'Anonymous'}</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="no-attendees">No one has registered yet. Be the first!</p>
                            )}
                        </div>
                    </div>

                    <div className="event-detail-sidebar">
                        <div className="glass-card">
                            <h3>Event Details</h3>
                            <div className="detail-list">
                                <div className="detail-item">
                                    <span className="detail-icon">📅</span>
                                    <div>
                                        <span className="detail-label">Date</span>
                                        <span className="detail-value">{eventDate.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-icon">⏰</span>
                                    <div>
                                        <span className="detail-label">Time</span>
                                        <span className="detail-value">{event.time}</span>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-icon">📍</span>
                                    <div>
                                        <span className="detail-label">Location</span>
                                        <span className="detail-value">{event.location}</span>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-icon">👤</span>
                                    <div>
                                        <span className="detail-label">Organiser</span>
                                        <span className="detail-value">{event.organiser}</span>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <span className="detail-icon">👥</span>
                                    <div>
                                        <span className="detail-label">Capacity</span>
                                        <span className="detail-value">{attendeeCount} / {event.maxAttendees}</span>
                                    </div>
                                </div>
                            </div>

                            {isAuthenticated && event.status !== 'completed' && event.status !== 'cancelled' && (
                                <div className="register-action">
                                    {isAttending ? (
                                        <button className="btn btn-secondary btn-full" onClick={handleUnregister} disabled={actionLoading}>
                                            {actionLoading ? 'Processing...' : 'Unregister'}
                                        </button>
                                    ) : (
                                        <button className="btn btn-accent btn-full" onClick={handleRegister} disabled={actionLoading || attendeeCount >= event.maxAttendees}>
                                            {actionLoading ? 'Processing...' : attendeeCount >= event.maxAttendees ? 'Event Full' : 'Register for Event'}
                                        </button>
                                    )}
                                </div>
                            )}

                            {!isAuthenticated && (
                                <p className="login-prompt">
                                    <Link to="/login">Sign in</Link> to register for this event.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetail;
