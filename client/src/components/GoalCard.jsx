import { useNavigate } from 'react-router-dom';
import './GoalCard.css';

const GoalCard = ({ goal }) => {
    const navigate = useNavigate();

    return (
        <div
            className="goal-card"
            style={{ '--goal-color': goal.color }}
            onClick={() => navigate(`/events?goalNumber=${goal.number}`)}
        >
            <div className="goal-card-accent" style={{ background: goal.color }}></div>
            <div className="goal-card-content">
                <span className="goal-number" style={{ color: goal.color }}>{goal.number}</span>
                <h3 className="goal-title">{goal.title}</h3>
                <p className="goal-description">{goal.description}</p>
                {goal.eventCount !== undefined && (
                    <div className="goal-event-count">
                        <span className="event-dot" style={{ background: goal.color }}></span>
                        {goal.eventCount} event{goal.eventCount !== 1 ? 's' : ''}
                    </div>
                )}
            </div>
        </div>
    );
};

export default GoalCard;
