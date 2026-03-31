import { useState, useEffect } from 'react';
import { getGoals } from '../services/api';
import GoalCard from '../components/GoalCard';
import './Goals.css';

const Goals = () => {
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGoals = async () => {
            try {
                const res = await getGoals();
                setGoals(res.data);
            } catch (err) {
                console.error('Error fetching goals:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchGoals();
    }, []);

    if (loading) return <div className="loading-spinner" style={{ paddingTop: '120px' }}><div className="spinner"></div></div>;

    return (
        <div className="goals-page">
            <div className="container">
                <div className="page-header">
                    <h1 className="section-title">The 17 Sustainable Development Goals</h1>
                    <p className="section-subtitle">The SDGs are a universal call to action to end poverty, protect the planet, and ensure that all people enjoy peace and prosperity by 2030. Click on any goal to see related events.</p>
                </div>
                <div className="goals-grid">
                    {goals.map((goal, i) => (
                        <GoalCard key={goal.number} goal={goal} style={{ animationDelay: `${i * 0.05}s` }} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Goals;
