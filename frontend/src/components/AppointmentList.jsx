import { useState, useEffect } from 'react';
import { getAppointmentsApi, deleteAppointmentApi, createAppointmentApi, getUsers } from '../api';

const AppointmentList = () => {
    const [appointments, setAppointments] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        patientName: '',
        doctor: '',
        date: '',
        time: '',
        reason: ''
    });
    const [apptToCancel, setApptToCancel] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const users = await getUsers();
            setDoctors(users.filter(u => u.role === 'doctor'));

            try {
                const appts = await getAppointmentsApi();
                setAppointments(appts);
            } catch (apptErr) {
                console.error('Failed to fetch appointments:', apptErr);
            }
        } catch (err) {
            console.error('Failed to fetch users:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            console.log('Attempting to cancel appointment with ID:', id);
            await deleteAppointmentApi(id);
            console.log('Cancellation successful for ID:', id);
            setAppointments(appointments.filter(a => a._id !== id));
            setApptToCancel(null);
        } catch (err) {
            console.error('Cancellation error:', err);
            alert('Failed to delete appointment: ' + (err.response?.data?.message || err.message));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const newAppt = await createAppointmentApi(formData);
            setAppointments([...appointments, { ...newAppt, doctor: doctors.find(d => d._id === formData.doctor) }]);
            setShowForm(false);
            setFormData({ patientName: '', doctor: '', date: '', time: '', reason: '' });
        } catch (err) {
            alert('Failed to book appointment.');
        }
    };

    if (loading) return <div className="main-content">Loading Appointments...</div>;

    return (
        <div className="main-content">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', width: '100%' }}>
                <h1 style={{ margin: 0 }}>APPOINTMENTS</h1>
                <button onClick={() => setShowForm(!showForm)} className="btn btn-primary" style={{ height: 'fit-content' }}>
                    {showForm ? 'CANCEL FORM' : '+ BOOK APPOINTMENT'}
                </button>
            </div>

            {showForm && (
                <div className="glass-panel" style={{ marginBottom: '2rem' }}>
                    <h3>Book New Appointment</h3>
                    <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div className="form-group">
                                <label>PATIENT NAME</label>
                                <input type="text" value={formData.patientName} onChange={(e) => setFormData({ ...formData, patientName: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>SELECT DOCTOR</label>
                                <select value={formData.doctor} onChange={(e) => setFormData({ ...formData, doctor: e.target.value })} required>
                                    <option value="">Choose Doctor</option>
                                    {doctors.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>DATE</label>
                                <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>TIME</label>
                                <input type="time" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} required />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>REASON / NOTES</label>
                            <textarea value={formData.reason} onChange={(e) => setFormData({ ...formData, reason: e.target.value })} rows="2"></textarea>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>RESERVE SLOT</button>
                            <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary" style={{ flex: 1 }}>CANCEL</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="data-table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>PATIENT</th>
                            <th>DOCTOR</th>
                            <th>DATE</th>
                            <th>TIME</th>
                            <th>STATUS</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map((appt) => (
                            <tr key={appt._id}>
                                <td style={{ fontWeight: '600' }}>{appt.patientName}</td>
                                <td>{appt.doctor?.name || 'Unknown'}</td>
                                <td>{new Date(appt.date).toLocaleDateString()}</td>
                                <td>{appt.time}</td>
                                <td>
                                    <span className="status-badge" style={{
                                        background: appt.status === 'Scheduled' ? '#e3f2fd' : '#f5f5f5',
                                        color: appt.status === 'Scheduled' ? '#1976d2' : '#666'
                                    }}>{appt.status}</span>
                                </td>
                                <td>
                                    <button onClick={() => setApptToCancel(appt)} className="btn btn-danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.7rem' }}>CANCEL</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {appointments.length === 0 && <div style={{ padding: '3rem', textAlign: 'center', color: '#888' }}>NO APPOINTMENTS SCHEDULED</div>}
            </div>

            {/* Custom Cancel Modal */}
            {apptToCancel && (
                <div className="sidebar-backdrop" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2100 }}>
                    <div className="glass-panel" style={{ maxWidth: '400px', width: '90%', textAlign: 'center', padding: '3rem' }}>
                        <div style={{ color: '#ff3b30', fontSize: '3.5rem', marginBottom: '1rem' }}>⚠️</div>
                        <h3 style={{ marginBottom: '1rem', letterSpacing: '2px' }}>REALLY CANCEL?</h3>
                        <p style={{ color: '#666', marginBottom: '2.5rem', fontSize: '0.9rem', lineHeight: '1.5' }}>
                            Cancel appointment for <strong>{apptToCancel.patientName}</strong>? <br /> This action cannot be undone.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button
                                onClick={() => setApptToCancel(null)}
                                className="btn btn-secondary"
                                style={{ flex: 1 }}
                            >
                                KEEP IT
                            </button>
                            <button
                                onClick={() => handleDelete(apptToCancel._id)}
                                className="btn btn-danger"
                                style={{ flex: 1, border: '1px solid #ff3b30' }}
                            >
                                CANCEL
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AppointmentList;
