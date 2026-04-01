import { useNavigate } from 'react-router-dom';
import './EventCard.css';

const sdgColors = {
    1: '#E5243B', 2: '#DDA63A', 3: '#4C9F38', 4: '#C5192D', 5: '#FF3A21',
    6: '#26BDE2', 7: '#FCC30B', 8: '#A21942', 9: '#FD6925', 10: '#DD1367',
    11: '#FD9D24', 12: '#BF8B2E', 13: '#3F7E44', 14: '#0A97D9', 15: '#56C02B',
    16: '#00689D', 17: '#19486A'
};

const sdgTitles = {
    1: 'No Poverty', 2: 'Zero Hunger', 3: 'Good Health', 4: 'Quality Education',
    5: 'Gender Equality', 6: 'Clean Water', 7: 'Clean Energy', 8: 'Decent Work',
    9: 'Innovation', 10: 'Reduced Inequalities', 11: 'Sustainable Cities',
    12: 'Responsible Consumption', 13: 'Climate Action', 14: 'Life Below Water',
    15: 'Life on Land', 16: 'Peace & Justice', 17: 'Partnerships'
};

const EventCard = ({ event }) => {
    const navigate = useNavigate();
    const goalColor = sdgColors[event.goalNumber] || '#1a73e8';
    const goalTitle = sdgTitles[event.goalNumber] || `Goal ${event.goalNumber}`;

    const eventDate = new Date(event.date);
    const formattedDate = eventDate.toLocaleDateString('en-GB', {
        day: 'numeric', month: 'short', year: 'numeric'
    });

    const attendeeCount = event.attendees?.length || 0;
    const capacityPercent = Math.round((attendeeCount / (event.maxAttendees || 100)) * 100);

    return (
        <div
            className="event-card"
            onClick={() => navigate(`/events/${event._id}`)}
            style={{ '--event-color': goalColor }}
        >
            <div className="event-card-accent" style={{ background: goalColor }}></div>

            <div className="event-card-body">
                <div className="event-card-header">
                    <span className={`badge badge-${event.status}`}>
                        {event.status}
                    </span>
                    <span className="event-goal-badge" style={{ background: `${goalColor}20`, color: goalColor }}>
                        SDG {event.goalNumber}
                    </span>
                </div>

                <h3 className="event-card-title">{event.title}</h3>
                <p className="event-card-desc">{event.description}</p>

                <div className="event-card-meta">
                    <div className="meta-item">
                        <span className="meta-icon">📅</span>
                        <span>{formattedDate}</span>
                    </div>
                    <div className="meta-item">
                        <span className="meta-icon">⏰</span>
                        <span>{event.time}</span>
                    </div>
                    <div className="meta-item">
                        <span className="meta-icon">📍</span>
                        <span>{event.location}</span>
                    </div>
                </div>

                <div className="event-card-footer">
                    <div className="attendee-bar">
                        <div className="attendee-fill" style={{ width: `${capacityPercent}%`, background: goalColor }}></div>
                    </div>
                    <span className="attendee-text">{attendeeCount}/{event.maxAttendees} attendees</span>
                </div>
            </div>
        </div>
    );
};

export default EventCard;
