import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createUser, getUserById, updateUser } from '../api';

const UserForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'doctor'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);

    useEffect(() => {
        if (isEdit) {
            fetchUser();
        }
    }, [id]);

    const fetchUser = async () => {
        try {
            const data = await getUserById(id);
            setFormData({
                name: data.name,
                email: data.email,
                role: data.role,
                password: '' // Don't pre-fill password
            });
        } catch (err) {
            setError('Failed to fetch user details.');
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (isEdit) {
                await updateUser(id, {
                    name: formData.name,
                    email: formData.email,
                    role: formData.role,
                    ...(formData.password && { password: formData.password })
                });
            } else {
                await createUser(formData);
            }
            navigate('/users');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save staff record.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="main-content">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', width: '100%' }}>
                <h1 style={{ margin: 0 }}>{isEdit ? 'EDIT STAFF MEMBER' : 'ADD NEW STAFF'}</h1>
                <button type="button" onClick={() => navigate('/users')} className="btn btn-secondary" style={{ height: 'fit-content' }}>
                    CANCEL
                </button>
            </div>

            <div className="glass-panel" style={{ maxWidth: '600px', margin: '0 auto' }}>
                {error && <div style={{ color: 'var(--danger)', marginBottom: '1.5rem', fontWeight: 'bold' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>FULL NAME</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>EMAIL ADDRESS</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>PASSWORD {isEdit && '(LEAVE BLANK TO KEEP CURRENT)'}</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required={!isEdit}
                            placeholder="••••••••"
                        />
                    </div>

                    <div className="form-group">
                        <label>SYSTEM ACCESS ROLE</label>
                        <select name="role" value={formData.role} onChange={handleChange} required>
                            <option value="doctor">DOCTOR</option>
                            <option value="nurse">NURSE</option>
                            <option value="staff">ADMIN STAFF</option>
                            <option value="admin">SYSTEM ADMIN</option>
                        </select>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 1, padding: '1.2rem' }}>
                            {loading ? 'SAVING...' : isEdit ? 'UPDATE STAFF RECORD' : 'CREATE STAFF RECORD'}
                        </button>
                        <button type="button" onClick={() => navigate('/users')} className="btn btn-secondary" style={{ flex: 1, padding: '1.2rem' }}>
                            BACK TO LIST
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserForm;
