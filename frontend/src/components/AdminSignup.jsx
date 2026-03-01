import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerApi } from '../api';

const AdminSignup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        adminCode: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        try {
            await registerApi(formData.name, formData.email, formData.password, 'admin', formData.adminCode);
            setSuccess(true);
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-container" style={{ maxWidth: '500px', margin: '4rem auto' }}>
            <div className="glass-panel">
                <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>ADMIN REGISTRATION</h2>

                {error && (
                    <div style={{ color: 'var(--danger)', marginBottom: '1.5rem', textAlign: 'center', fontWeight: 'bold' }}>
                        {error}
                    </div>
                )}

                {success && (
                    <div style={{ color: 'green', marginBottom: '1.5rem', textAlign: 'center', fontWeight: 'bold' }}>
                        Registration successful! Redirecting to login...
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>FULL NAME</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="David"
                        />
                    </div>

                    <div className="form-group">
                        <label>ADMIN EMAIL</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="david@hospital.com"
                        />
                    </div>

                    <div className="form-group">
                        <label>PASSWORD</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            placeholder="••••••"
                        />
                    </div>

                    <div className="form-group">
                        <label>CONFIRM PASSWORD</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            placeholder="••••••"
                        />
                    </div>

                    <div className="form-group">
                        <label>SECRET ADMIN CODE</label>
                        <input
                            type="text"
                            name="adminCode"
                            value={formData.adminCode}
                            onChange={handleChange}
                            required
                            placeholder="Enter code to verify admin status"
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                        style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}
                    >
                        {loading ? 'PROCESSING...' : 'REGISTER AS ADMIN'}
                    </button>
                </form>

                <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.9rem' }}>
                    <p>ALREADY HAVE AN ACCOUNT? <Link to="/login" style={{ color: 'var(--black)', fontWeight: '800', textDecoration: 'underline' }}>LOGIN</Link></p>
                </div>
            </div>
        </div>
    );
};

export default AdminSignup;
