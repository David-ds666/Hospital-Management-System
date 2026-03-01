import { useState, useEffect } from 'react';
import { getUsers, deleteUser } from '../api';
import { Link, useNavigate } from 'react-router-dom';

const UserList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [userToDelete, setUserToDelete] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const data = await getUsers();
            setUsers(data);
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
            }
            setError('Failed to fetch hospital staff.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            console.log('Attempting to delete staff member with ID:', id);
            await deleteUser(id);
            console.log('Delete successful for ID:', id);
            setUsers(users.filter(user => user._id !== id));
            setUserToDelete(null);
        } catch (err) {
            console.error('Staff delete error:', err);
            if (err.response?.status === 401 || err.response?.status === 403) {
                alert('Session expired or unauthorized. Please login again.');
                window.location.href = '/login';
            } else {
                alert('Failed to delete user: ' + (err.response?.data?.message || err.message));
            }
        }
    };

    if (loading) return <div className="main-content">LOADING STAFF DIRECTORY...</div>;

    return (
        <div className="main-content">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', width: '100%' }}>
                <h1 style={{ margin: 0 }}>HOSPITAL STAFF</h1>
                <Link to="/users/new" className="btn btn-primary" style={{ height: 'fit-content' }}>
                    + ADD NEW STAFF
                </Link>
            </div>

            {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}

            <div className="data-table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>NAME</th>
                            <th>EMAIL</th>
                            <th>ROLE</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user._id}>
                                <td style={{ fontWeight: '600' }}>{user.name}</td>
                                <td>{user.email}</td>
                                <td>
                                    <span className="status-badge">{user.role}</span>
                                </td>
                                <td>
                                    <div className="actions">
                                        <Link to={`/users/edit/${user._id}`} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.7rem' }}>
                                            EDIT
                                        </Link>
                                        <button
                                            onClick={() => setUserToDelete(user)}
                                            className="btn btn-danger"
                                            style={{ padding: '0.5rem 1rem', fontSize: '0.7rem' }}
                                        >
                                            DELETE
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {users.length === 0 && (
                    <div style={{ padding: '3rem', textAlign: 'center', color: '#888' }}>
                        NO STAFF RECORDS FOUND
                    </div>
                )}
            </div>

            {/* Custom Delete Modal */}
            {userToDelete && (
                <div className="sidebar-backdrop" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2100 }}>
                    <div className="glass-panel" style={{ maxWidth: '400px', width: '90%', textAlign: 'center', padding: '3rem' }}>
                        <div style={{ color: '#ff3b30', fontSize: '3.5rem', marginBottom: '1rem' }}>⚠️</div>
                        <h3 style={{ marginBottom: '1rem', letterSpacing: '2px' }}>REALLY DELETE?</h3>
                        <p style={{ color: '#666', marginBottom: '2.5rem', fontSize: '0.9rem', lineHeight: '1.5' }}>
                            You are about to remove <strong>{userToDelete.name}</strong> from the system. <br /> This action cannot be undone.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button
                                onClick={() => setUserToDelete(null)}
                                className="btn btn-secondary"
                                style={{ flex: 1 }}
                            >
                                CANCEL
                            </button>
                            <button
                                onClick={() => handleDelete(userToDelete._id)}
                                className="btn btn-danger"
                                style={{ flex: 1, border: '1px solid #ff3b30' }}
                            >
                                DELETE
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserList;
