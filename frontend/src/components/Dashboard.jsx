import { useState, useEffect } from 'react';
import { getDashboardStats } from '../api';

const Dashboard = () => {
    const [stats, setStats] = useState({
        patients: 0,
        doctors: 0,
        nurses: 0,
        staff: 0
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getDashboardStats();
                setStats(data);
            } catch (err) {
                setError('Failed to load dashboard statistics.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const cards = [
        { title: 'PATIENTS', value: stats.patients, icon: '👤', color: '#000' },
        { title: 'DOCTORS', value: stats.doctors, icon: '🩺', color: '#000' },
        { title: 'NURSES', value: stats.nurses, icon: '🏥', color: '#000' },
        { title: 'TOTAL STAFF', value: stats.staff + stats.doctors + stats.nurses, icon: '👥', color: '#000' },
    ];

    if (loading) return <div className="main-content">Loading Dashboard...</div>;

    return (
        <div className="main-content">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <h2 style={{ margin: 0 }}>System Dashboard</h2>
                <div className="status-badge" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '20px', padding: '0.4rem 1rem' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#34c759', boxShadow: '0 0 8px #34c759' }}></span>
                    LIVE SYSTEM STATUS
                </div>
            </div>

            {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '2rem',
                marginBottom: '4rem'
            }}>
                {cards.map((card, index) => (
                    <div key={index} className="glass-panel" style={{
                        padding: '2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center'
                    }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{card.icon}</div>
                        <h3 style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{card.title}</h3>
                        <div style={{ fontSize: '2.5rem', fontWeight: '800', marginTop: '0.5rem' }}>{card.value}</div>
                    </div>
                ))}
            </div>

            <div className="glass-panel">
                <h3>Quick Overview</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Welcome to the Hospital Management System portal. Here you can manage patients, staff, and system settings.
                </p>
                <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span>Database Connection</span>
                        <span style={{ color: 'green', fontWeight: 'bold' }}>ACTIVE</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span>API Status</span>
                        <span style={{ color: 'green', fontWeight: 'bold' }}>ONLINE</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Environment</span>
                        <span style={{ fontWeight: 'bold' }}>DEVELOPMENT</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
