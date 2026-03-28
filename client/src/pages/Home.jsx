import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getEvents, getGoals, getEventStats } from '../services/api';
import EventCard from '../components/EventCard';
import './Home.css';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [goals, setGoals] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [eventsRes, goalsRes, statsRes] = await Promise.all([
                    getEvents({ status: 'upcoming' }),
                    getGoals(),
                    getEventStats()
                ]);
                setEvents(eventsRes.data.slice(0, 6));
                setGoals(goalsRes.data);
                setStats(statsRes.data);
            } catch (err) {
                console.error('Error fetching data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-bg"></div>
                <div className="container hero-content">
                    <div className="hero-text fade-in-up">
                        <h1>Take Action on the<br /><span className="hero-gradient">Sustainable Development Goals</span></h1>
                        <p>Discover, create, and join events that make a real difference. Connect with communities working towards the UN's 17 SDGs.</p>
                        <div className="hero-buttons">
                            <Link to="/events" className="btn btn-primary">Browse Events</Link>
                            <Link to="/goals" className="btn btn-secondary">Explore Goals</Link>
                        </div>
                    </div>
                    <div className="hero-visual fade-in-up">
                        <div className="sdg-wheel">
                            {goals.slice(0, 17).map((goal, i) => (
                                <div
                                    key={goal.number}
                                    className="wheel-segment"
                                    style={{
                                        background: goal.color,
                                        transform: `rotate(${(i * 360) / 17}deg)`,
                                        '--delay': `${i * 0.05}s`
                                    }}
                                >
                                    <span className="wheel-number">{goal.number}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card glass-card">
                            <span className="stat-number">{stats?.totalEvents || 0}</span>
                            <span className="stat-label">Total Events</span>
                        </div>
                        <div className="stat-card glass-card">
                            <span className="stat-number">{stats?.upcomingEvents || 0}</span>
                            <span className="stat-label">Upcoming</span>
                        </div>
                        <div className="stat-card glass-card">
                            <span className="stat-number">{stats?.totalAttendees || 0}</span>
                            <span className="stat-label">Participants</span>
                        </div>
                        <div className="stat-card glass-card">
                            <span className="stat-number">17</span>
                            <span className="stat-label">SDG Goals</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* SDG Goals Mini Grid */}
            <section className="sdg-preview">
                <div className="container">
                    <h2 className="section-title">The 17 Global Goals</h2>
                    <p className="section-subtitle">The Sustainable Development Goals are a call to action to end poverty, protect the planet, and ensure prosperity for all.</p>
                    <div className="sdg-mini-grid">
                        {goals.map((goal) => (
                            <Link
                                to={`/events?goalNumber=${goal.number}`}
                                key={goal.number}
                                className="sdg-mini-card"
                                style={{ background: goal.color }}
                                title={goal.title}
                            >
                                <span className="sdg-mini-number">{goal.number}</span>
                                <span className="sdg-mini-title">{goal.title}</span>
                            </Link>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '32px' }}>
                        <Link to="/goals" className="btn btn-secondary">View All Goals →</Link>
                    </div>
                </div>
            </section>

            {/* Featured Events */}
            <section className="featured-events">
                <div className="container">
                    <h2 className="section-title">Upcoming Events</h2>
                    <p className="section-subtitle">Join these upcoming events and contribute to the global goals.</p>

                    {loading ? (
                        <div className="loading-spinner"><div className="spinner"></div></div>
                    ) : events.length > 0 ? (
                        <div className="events-grid">
                            {events.map((event) => (
                                <EventCard key={event._id} event={event} />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <h3>No upcoming events yet</h3>
                            <p>Be the first to create an SDG event!</p>
                            <Link to="/create-event" className="btn btn-primary">Create Event</Link>
                        </div>
                    )}

                    {events.length > 0 && (
                        <div style={{ textAlign: 'center', marginTop: '40px' }}>
                            <Link to="/events" className="btn btn-secondary">View All Events →</Link>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card glass-card">
                        <h2>Ready to Make a Difference?</h2>
                        <p>Create your own SDG event and inspire your community to take action.</p>
                        <Link to="/create-event" className="btn btn-accent">Create an Event</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
