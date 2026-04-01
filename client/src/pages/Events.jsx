import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getEvents } from '../services/api';
import { useAuth } from '../context/AuthContext';
import EventCard from '../components/EventCard';
import './Events.css';

const sdgTitles = {
    1: 'No Poverty', 2: 'Zero Hunger', 3: 'Good Health', 4: 'Quality Education',
    5: 'Gender Equality', 6: 'Clean Water', 7: 'Clean Energy', 8: 'Decent Work',
    9: 'Innovation', 10: 'Reduced Inequalities', 11: 'Sustainable Cities',
    12: 'Responsible Consumption', 13: 'Climate Action', 14: 'Life Below Water',
    15: 'Life on Land', 16: 'Peace & Justice', 17: 'Partnerships'
};

const Events = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();
    const { isAuthenticated } = useAuth();

    const [search, setSearch] = useState(searchParams.get('search') || '');
    const [goalFilter, setGoalFilter] = useState(searchParams.get('goalNumber') || '');
    const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || '');

    useEffect(() => {
        const fetchEvents = async () => {
            setLoading(true);
            try {
                const params = {};
                if (search) params.search = search;
                if (goalFilter) params.goalNumber = goalFilter;
                if (statusFilter) params.status = statusFilter;

                const res = await getEvents(params);
                setEvents(res.data);
            } catch (err) {
                console.error('Error fetching events:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, [search, goalFilter, statusFilter]);

    const handleSearch = (e) => {
        e.preventDefault();
        const newParams = {};
        if (search) newParams.search = search;
        if (goalFilter) newParams.goalNumber = goalFilter;
        if (statusFilter) newParams.status = statusFilter;
        setSearchParams(newParams);
    };

    const clearFilters = () => {
        setSearch('');
        setGoalFilter('');
        setStatusFilter('');
        setSearchParams({});
    };

    return (
        <div className="events-page">
            <div className="container">
                <div className="events-header">
                    <div>
                        <h1 className="section-title">SDG Events</h1>
                        <p className="section-subtitle">
                            {goalFilter ? `Showing events for SDG ${goalFilter}: ${sdgTitles[goalFilter]}` : 'Discover events that drive sustainable change'}
                        </p>
                    </div>
                    {isAuthenticated && (
                        <Link to="/create-event" className="btn btn-primary">+ Create Event</Link>
                    )}
                </div>

                <form className="events-filters glass-card" onSubmit={handleSearch}>
                    <div className="filter-row">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search events by title..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <select
                            className="form-control"
                            value={goalFilter}
                            onChange={(e) => setGoalFilter(e.target.value)}
                        >
                            <option value="">All Goals</option>
                            {Object.entries(sdgTitles).map(([num, title]) => (
                                <option key={num} value={num}>SDG {num}: {title}</option>
                            ))}
                        </select>
                        <select
                            className="form-control"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="">All Status</option>
                            <option value="upcoming">Upcoming</option>
                            <option value="ongoing">Ongoing</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                        <button type="button" className="btn btn-secondary btn-sm" onClick={clearFilters}>Clear</button>
                    </div>
                </form>

                {loading ? (
                    <div className="loading-spinner"><div className="spinner"></div></div>
                ) : events.length > 0 ? (
                    <>
                        <p className="results-count">{events.length} event{events.length !== 1 ? 's' : ''} found</p>
                        <div className="events-grid">
                            {events.map((event) => (
                                <EventCard key={event._id} event={event} />
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="empty-state">
                        <h3>No events found</h3>
                        <p>Try adjusting your filters or create a new event.</p>
                        {isAuthenticated && (
                            <Link to="/create-event" className="btn btn-primary">Create Event</Link>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Events;
