import { useState, useEffect } from 'react';
import { getProfile, updateProfile } from '../api';

const Settings = () => {
    const [profile, setProfile] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await getProfile();
                setProfile({
                    name: data.name,
                    email: data.email,
                    password: ''
                });
            } catch (error) {
                console.error('Error fetching profile:', error);
                setMessage({ type: 'error', text: 'Failed to load profile.' });
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });
        try {
            const dataToUpdate = { name: profile.name, email: profile.email };
            if (profile.password) {
                dataToUpdate.password = profile.password;
            }
            await updateProfile(dataToUpdate);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
            setProfile({ ...profile, password: '' });
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Update failed.' });
        }
    };

    if (loading) return <div className="main-content">Loading...</div>;

    return (
        <div className="main-content">
            <div className="page-header">
                <h1>SETTINGS</h1>
            </div>

            {message.text && (
                <div style={{
                    padding: '1rem',
                    marginBottom: '1rem',
                    borderRadius: '8px',
                    backgroundColor: message.type === 'success' ? 'rgba(52, 199, 89, 0.1)' : 'rgba(255, 59, 48, 0.1)',
                    color: message.type === 'success' ? '#34c759' : '#ff3b30',
                    border: `1px solid ${message.type === 'success' ? '#34c759' : '#ff3b30'}`,
                    fontWeight: '600'
                }}>
                    {message.text}
                </div>
            )}

            <div className="glass-panel" style={{ maxWidth: '600px' }}>
                <h3 style={{ borderBottom: '2px solid var(--primary)', paddingBottom: '0.5rem', marginBottom: '1.5rem', fontSize: '1rem' }}>
                    EDIT PROFILE
                </h3>
                <form onSubmit={handleSave}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={profile.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={profile.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>New Password (leave blank to keep current)</label>
                        <input
                            type="password"
                            name="password"
                            value={profile.password}
                            onChange={handleChange}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                        SAVE CHANGES
                    </button>
                </form>
            </div>

            <div className="glass-panel" style={{ maxWidth: '600px', marginTop: '2rem' }}>
                <h3 style={{ borderBottom: '2px solid var(--primary)', paddingBottom: '0.5rem', marginBottom: '1.5rem', fontSize: '1rem' }}>
                    SYSTEM PREFERENCES
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ fontWeight: '700', fontSize: '0.9rem' }}>AUTO-REFRESH DASHBOARD</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Automatically refresh statistics every 60 seconds</div>
                        </div>
                        <input
                            type="checkbox"
                            style={{ width: '40px', height: '20px', cursor: 'pointer' }}
                            checked={localStorage.getItem('hms_auto_refresh') === 'true'}
                            onChange={(e) => {
                                localStorage.setItem('hms_auto_refresh', e.target.checked);
                                window.location.reload(); // Refresh to apply
                            }}
                        />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                        <div>
                            <div style={{ fontWeight: '700', fontSize: '0.9rem' }}>COMPACT VIEW</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Use condensed spacing for tables and lists</div>
                        </div>
                        <input
                            type="checkbox"
                            style={{ width: '40px', height: '20px', cursor: 'pointer' }}
                            checked={localStorage.getItem('hms_compact_view') === 'true'}
                            onChange={(e) => {
                                localStorage.setItem('hms_compact_view', e.target.checked);
                                window.location.reload(); // Refresh to apply
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className="glass-panel" style={{ marginTop: '2rem', padding: '2rem', textAlign: 'center' }}>
                <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '0.85rem' }}>
                    Additional system configurations will be available in future updates.
                </p>
            </div>
        </div>
    );
};

export default Settings;
