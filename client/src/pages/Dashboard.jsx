import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getEvents, getEventStats } from '../services/api';
import { useAuth } from '../context/AuthContext';
import EventCard from '../components/EventCard';
import './Dashboard.css';

const sdgColors = {
    1: '#E5243B', 2: '#DDA63A', 3: '#4C9F38', 4: '#C5192D', 5: '#FF3A21',
    6: '#26BDE2', 7: '#FCC30B', 8: '#A21942', 9: '#FD6925', 10: '#DD1367',
    11: '#FD9D24', 12: '#BF8B2E', 13: '#3F7E44', 14: '#0A97D9', 15: '#56C02B',
    16: '#00689D', 17: '#19486A'
};

const Dashboard = () => {
    const { user } = useAuth();
    const [events, setEvents] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [eventsRes, statsRes] = await Promise.all([
                    getEvents(),
                    getEventStats()
                ]);
                setEvents(eventsRes.data);
                setStats(statsRes.data);
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const myEvents = events.filter(e =>
        e.attendees?.some(a => a._id === user?.id || a === user?.id)
    );

    const myCreatedEvents = events.filter(e =>
        e.createdBy?._id === user?.id || e.createdBy === user?.id
    );

    if (loading) return <div className="loading-spinner" style={{ paddingTop: '120px' }}><div className="spinner"></div></div>;

    return (
        <div className="dashboard-page">
            <div className="container">
                <div className="dashboard-header">
                    <div>
                        <h1 className="section-title">Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
                        <p className="section-subtitle">Here's your SDG events overview</p>
                    </div>
                    <Link to="/create-event" className="btn btn-primary">+ Create Event</Link>
                </div>

                {/* Stats Cards */}
                <div className="dashboard-stats">
                    <div className="dash-stat glass-card">
                        <span className="dash-stat-number">{stats?.totalEvents || 0}</span>
                        <span className="dash-stat-label">Total Events</span>
                    </div>
                    <div className="dash-stat glass-card">
                        <span className="dash-stat-number" style={{ color: '#4a90e2' }}>{stats?.upcomingEvents || 0}</span>
                        <span className="dash-stat-label">Upcoming</span>
                    </div>
                    <div className="dash-stat glass-card">
                        <span className="dash-stat-number" style={{ color: '#00bfa5' }}>{stats?.completedEvents || 0}</span>
                        <span className="dash-stat-label">Completed</span>
                    </div>
                    <div className="dash-stat glass-card">
                        <span className="dash-stat-number" style={{ color: '#FCC30B' }}>{stats?.totalAttendees || 0}</span>
                        <span className="dash-stat-label">Total Attendees</span>
                    </div>
                </div>

                {/* Events by Goal Chart */}
                {stats?.eventsByGoal?.length > 0 && (
                    <div className="glass-card dashboard-chart">
                        <h2>Events by SDG Goal</h2>
                        <div className="bar-chart">
                            {stats.eventsByGoal.map(item => (
                                <div key={item._id} className="bar-item">
                                    <div className="bar-label">SDG {item._id}</div>
                                    <div className="bar-track">
                                        <div
                                            className="bar-fill"
                                            style={{
                                                width: `${(item.count / Math.max(...stats.eventsByGoal.map(g => g.count))) * 100}%`,
                                                background: sdgColors[item._id]
                                            }}
                                        ></div>
                                    </div>
                                    <div className="bar-count">{item.count}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* My Created Events */}
                <section className="dashboard-section">
                    <h2>Events I Created ({myCreatedEvents.length})</h2>
                    {myCreatedEvents.length > 0 ? (
                        <div className="events-grid">
                            {myCreatedEvents.map(event => (
                                <EventCard key={event._id} event={event} />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <h3>No events created yet</h3>
                            <p>Start by creating your first SDG event</p>
                            <Link to="/create-event" className="btn btn-primary">Create Event</Link>
                        </div>
                    )}
                </section>

                {/* Events I'm Attending */}
                <section className="dashboard-section">
                    <h2>Events I'm Attending ({myEvents.length})</h2>
                    {myEvents.length > 0 ? (
                        <div className="events-grid">
                            {myEvents.map(event => (
                                <EventCard key={event._id} event={event} />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <h3>Not attending any events</h3>
                            <p>Browse events and register to attend</p>
                            <Link to="/events" className="btn btn-secondary">Browse Events</Link>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default Dashboard;
