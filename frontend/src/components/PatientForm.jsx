import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createPatient, getPatient, updatePatient, getUsers } from '../api';

const PatientForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: 'Male',
        bloodGroup: '',
        mobileNumber: '',
        address: '',
        medicalHistory: '',
        lastVisitNotes: '',
        isReturningPatient: false,
        status: 'Under Observation',
        assignedDoctor: '',
        roomNumber: '',
        wardType: 'General'
    });
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);

    useEffect(() => {
        fetchDoctors();
        if (isEdit) {
            fetchPatient();
        }
    }, [id]);

    const fetchDoctors = async () => {
        try {
            const users = await getUsers();
            // Filter only doctors (and perhaps nurses/staff if allowed)
            const staffList = users.filter(u => u.role === 'doctor' || u.role === 'nurse');
            setDoctors(staffList);
        } catch (err) {
            console.error('Failed to fetch doctors:', err);
        }
    };

    const fetchPatient = async () => {
        try {
            const data = await getPatient(id);
            setFormData({
                ...data,
                assignedDoctor: data.assignedDoctor?._id || ''
            });
        } catch (err) {
            setError('Failed to fetch patient details.');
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
                await updatePatient(id, formData);
            } else {
                await createPatient(formData);
            }
            navigate('/patients');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save patient record.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="main-content">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', width: '100%' }}>
                <h1 style={{ margin: 0 }}>{isEdit ? 'EDIT PATIENT RECORD' : 'ADD NEW PATIENT'}</h1>
                <button type="button" onClick={() => navigate('/patients')} className="btn btn-secondary" style={{ height: 'fit-content' }}>
                    CANCEL
                </button>
            </div>

            <div className="glass-panel" style={{ maxWidth: '900px', margin: '0 auto' }}>
                {error && <div style={{ color: 'var(--danger)', marginBottom: '1.5rem', fontWeight: 'bold' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="form-group">
                            <label>FULL NAME</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="e.g. Michael Ross" />
                        </div>
                        <div className="form-group">
                            <label>AGE</label>
                            <input type="number" name="age" value={formData.age} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>GENDER</label>
                            <select name="gender" value={formData.gender} onChange={handleChange} required>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>BLOOD GROUP</label>
                            <input type="text" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} required placeholder="e.g. O+" />
                        </div>
                        <div className="form-group">
                            <label>MOBILE NUMBER</label>
                            <input type="text" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} required placeholder="e.g. +1 555-0123" />
                        </div>
                        <div className="form-group">
                            <label>STATUS</label>
                            <select name="status" value={formData.status} onChange={handleChange} required>
                                <option value="Admitted">Admitted</option>
                                <option value="Discharged">Discharged</option>
                                <option value="Under Observation">Under Observation</option>
                            </select>
                        </div>
                        <div className="form-group" style={{ gridColumn: 'span 2' }}>
                            <label>ASSIGNED DOCTOR / MEDICAL STAFF</label>
                            <select name="assignedDoctor" value={formData.assignedDoctor} onChange={handleChange}>
                                <option value="">Select a Staff Member</option>
                                {doctors.map(doc => (
                                    <option key={doc._id} value={doc._id}>
                                        {doc.name} ({doc.role.toUpperCase()}) - {doc.email}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>ROOM NUMBER</label>
                            <input type="number" name="roomNumber" value={formData.roomNumber} onChange={handleChange} placeholder="e.g. 101" />
                        </div>
                        <div className="form-group">
                            <label>WARD TYPE</label>
                            <select name="wardType" value={formData.wardType} onChange={handleChange}>
                                <option value="General">General</option>
                                <option value="Private">Private</option>
                                <option value="ICU">ICU</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group" style={{ marginTop: '1rem' }}>
                        <label>ADDRESS</label>
                        <textarea name="address" value={formData.address} onChange={handleChange} rows="2"></textarea>
                    </div>

                    <div className="form-group">
                        <label>MEDICAL HISTORY / PRE-EXISTING CONDITIONS</label>
                        <textarea name="medicalHistory" value={formData.medicalHistory} onChange={handleChange} rows="3"></textarea>
                    </div>

                    <div className="form-group">
                        <label>LAST VISIT NOTES / CURRENT COMPLAINTS</label>
                        <textarea name="lastVisitNotes" value={formData.lastVisitNotes} onChange={handleChange} rows="3"></textarea>
                    </div>

                    <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1.5rem', padding: '1rem', background: '#f9f9f9', border: '1px solid #eee' }}>
                        <input
                            type="checkbox"
                            name="isReturningPatient"
                            checked={formData.isReturningPatient}
                            onChange={(e) => setFormData({ ...formData, isReturningPatient: e.target.checked })}
                            style={{ width: '20px', height: '20px' }}
                        />
                        <label style={{ marginBottom: 0 }}>THIS IS A RETURNING PATIENT</label>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 1, padding: '1.2rem' }}>
                            {loading ? 'SAVING...' : isEdit ? 'UPDATE RECORD' : 'CREATE PATIENT RECORD'}
                        </button>
                        <button type="button" onClick={() => navigate('/patients')} className="btn btn-secondary" style={{ flex: 1, padding: '1.2rem' }}>
                            DISCARD CHANGES
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PatientForm;
