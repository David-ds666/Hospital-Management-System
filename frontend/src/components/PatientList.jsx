import { useState, useEffect } from 'react';
import { getPatients, deletePatient } from '../api';
import { Link } from 'react-router-dom';

const PatientList = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [patientToDelete, setPatientToDelete] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = async () => {
        try {
            const data = await getPatients();
            setPatients(data);
        } catch (err) {
            setError('Failed to fetch patients.');
        } finally {
            setLoading(false);
        }
    };

    const filteredPatients = patients.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (p.mobileNumber && p.mobileNumber.includes(searchTerm));
        const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this patient record?')) {
            try {
                console.log('Attempting to delete patient:', id);
                await deletePatient(id);
                console.log('Delete successful');
                setPatients(patients.filter(p => p._id !== id));
            } catch (err) {
                console.error('Delete error:', err);
                alert('Failed to delete patient: ' + (err.response?.data?.message || err.message));
            }
        }
    };

    if (loading) return <div className="main-content" style={{ paddingLeft: '6rem' }}>LOADING PATIENTS...</div>;

    return (
        <div className="main-content">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', width: '100%' }}>
                <h1 style={{ margin: 0 }}>PATIENTS</h1>
                <Link to="/patients/new" className="btn btn-primary" style={{ height: 'fit-content' }}>
                    + ADD NEW PATIENT
                </Link>
            </div>

            <div className="glass-panel" style={{ marginBottom: '2rem', padding: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
                <div style={{ flex: 1, minWidth: '300px' }}>
                    <label style={{ fontSize: '0.7rem' }}>SEARCH BY NAME OR MOBILE</label>
                    <input
                        type="text"
                        placeholder="Search patients..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ padding: '0.8rem' }}
                    />
                </div>
                <div style={{ width: '200px' }}>
                    <label style={{ fontSize: '0.7rem' }}>FILTER BY STATUS</label>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        style={{ padding: '0.8rem' }}
                    >
                        <option value="All">All Statuses</option>
                        <option value="Admitted">Admitted</option>
                        <option value="Discharged">Discharged</option>
                        <option value="Under Observation">Under Observation</option>
                    </select>
                </div>
            </div>

            {error && <div className="error-msg" style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}

            <div className="data-table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>NAME</th>
                            <th>AGE / GENDER</th>
                            <th>ROOM / WARD</th>
                            <th>MOBILE</th>
                            <th>ASSIGNED DOCTOR</th>
                            <th>STATUS</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPatients.map((patient) => (
                            <tr key={patient._id}>
                                <td style={{ fontWeight: '600' }}>{patient.name}</td>
                                <td>{patient.age} / {patient.gender}</td>
                                <td>
                                    {patient.roomNumber ? (
                                        <div style={{ fontWeight: '600' }}>
                                            Rm {patient.roomNumber} <span style={{ fontSize: '0.7rem', color: '#666', fontWeight: '400' }}>({patient.wardType})</span>
                                        </div>
                                    ) : (
                                        <span style={{ color: '#ccc', fontSize: '0.8rem' }}>N/A</span>
                                    )}
                                </td>
                                <td>{patient.mobileNumber || 'N/A'}</td>
                                <td>
                                    {patient.assignedDoctor ? (
                                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                                            <span style={{ fontWeight: '600' }}>{patient.assignedDoctor.name}</span>
                                            <span style={{ fontSize: '0.7rem', color: '#888' }}>{patient.assignedDoctor.email}</span>
                                        </div>
                                    ) : (
                                        <span style={{ color: '#ccc', fontSize: '0.8rem' }}>NOT ASSIGNED</span>
                                    )}
                                </td>
                                <td>
                                    <span className="status-badge" style={{
                                        background: patient.status === 'Admitted' ? '#ffebee' :
                                            patient.status === 'Discharged' ? '#e8f5e9' : '#fff3e0',
                                        color: patient.status === 'Admitted' ? '#c62828' :
                                            patient.status === 'Discharged' ? '#2e7d32' : '#ef6c00'
                                    }}>
                                        {patient.status}
                                    </span>
                                </td>
                                <td>
                                    <div className="actions">
                                        <button
                                            onClick={() => setSelectedPatient(patient)}
                                            className="btn btn-secondary"
                                            style={{ padding: '0.5rem 1rem', fontSize: '0.7rem' }}
                                        >
                                            INFO
                                        </button>
                                        <Link to={`/patients/edit/${patient._id}`} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.7rem' }}>
                                            EDIT
                                        </Link>
                                        <button
                                            onClick={() => setPatientToDelete(patient)}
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
                {filteredPatients.length === 0 && (
                    <div style={{ padding: '3rem', textAlign: 'center', color: '#888' }}>
                        {searchTerm || statusFilter !== 'All' ? 'NO MATCHING RECORDS FOUND' : 'NO PATIENT RECORDS FOUND'}
                    </div>
                )}
            </div>
            {/* More Info Modal */}
            {selectedPatient && (
                <div className="sidebar-backdrop" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
                    <div className="glass-panel" style={{ maxWidth: '600px', width: '90%', position: 'relative', overflowY: 'auto', maxHeight: '90vh' }}>
                        <button
                            onClick={() => setSelectedPatient(null)}
                            style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
                        >
                            ×
                        </button>
                        <h2 style={{ marginBottom: '0.5rem' }}>{selectedPatient.name}</h2>
                        <p style={{ color: '#888', fontSize: '0.8rem', marginBottom: '2rem' }}>Patient ID: {selectedPatient._id}</p>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            <div>
                                <label style={{ fontSize: '0.65rem', color: '#666', fontWeight: '800' }}>AGE / GENDER</label>
                                <p style={{ fontWeight: '600', fontSize: '1.1rem' }}>{selectedPatient.age} / {selectedPatient.gender}</p>
                            </div>
                            <div>
                                <label style={{ fontSize: '0.65rem', color: '#666', fontWeight: '800' }}>BLOOD GROUP</label>
                                <p style={{ fontWeight: '700', color: 'var(--danger)', fontSize: '1.1rem' }}>{selectedPatient.bloodGroup}</p>
                            </div>
                            <div>
                                <label style={{ fontSize: '0.65rem', color: '#666', fontWeight: '800' }}>ROOM / WARD</label>
                                <p style={{ fontWeight: '600' }}>
                                    {selectedPatient.roomNumber || 'N/A'} / {selectedPatient.wardType || 'General'}
                                </p>
                            </div>
                            <div>
                                <label style={{ fontSize: '0.65rem', color: '#666', fontWeight: '800' }}>MOBILE NUMBER</label>
                                <p style={{ fontWeight: '600' }}>{selectedPatient.mobileNumber || 'N/A'}</p>
                            </div>
                            <div>
                                <label style={{ fontSize: '0.65rem', color: '#666', fontWeight: '800' }}>RETURNING PATIENT</label>
                                <p style={{ fontWeight: '600' }}>{selectedPatient.isReturningPatient ? 'YES' : 'NO'}</p>
                            </div>
                        </div>

                        <div style={{ marginTop: '2rem' }}>
                            <label style={{ fontSize: '0.65rem', color: '#666', fontWeight: '800' }}>ADDRESS</label>
                            <p style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>{selectedPatient.address || 'No address provided.'}</p>
                        </div>

                        <div style={{ marginTop: '2rem' }}>
                            <label style={{ fontSize: '0.65rem', color: '#666', fontWeight: '800' }}>MEDICAL HISTORY / PRE-EXISTING CONDITIONS</label>
                            <p style={{ fontSize: '0.9rem', padding: '1rem', background: '#f5f5f5', borderLeft: '4px solid #333', lineHeight: '1.5' }}>
                                {selectedPatient.medicalHistory || 'No history recorded.'}
                            </p>
                        </div>

                        <div style={{ marginTop: '2rem' }}>
                            <label style={{ fontSize: '0.65rem', color: '#666', fontWeight: '800' }}>LAST VISIT NOTES / CURRENT COMPLAINTS</label>
                            <p style={{ fontSize: '0.9rem', padding: '1rem', background: '#eef', borderLeft: '4px solid var(--primary)', lineHeight: '1.5' }}>
                                {selectedPatient.lastVisitNotes || 'No notes from last visit.'}
                            </p>
                        </div>

                        <div style={{ marginTop: '2rem' }}>
                            <label style={{ fontSize: '0.65rem', color: '#666', fontWeight: '800' }}>ASSIGNED DOCTOR</label>
                            {selectedPatient.assignedDoctor ? (
                                <p style={{ fontWeight: '600' }}>{selectedPatient.assignedDoctor.name} ({selectedPatient.assignedDoctor.email})</p>
                            ) : (
                                <p style={{ color: '#ccc' }}>NOT ASSIGNED</p>
                            )}
                        </div>

                        <button
                            onClick={() => setSelectedPatient(null)}
                            className="btn btn-primary"
                            style={{ width: '100%', marginTop: '3rem' }}
                        >
                            CLOSE
                        </button>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {patientToDelete && (
                <div className="sidebar-backdrop" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2100 }}>
                    <div className="glass-panel" style={{ maxWidth: '400px', width: '90%', textAlign: 'center' }}>
                        <div style={{ color: 'var(--danger)', fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
                        <h3 style={{ marginBottom: '1rem', letterSpacing: '2px' }}>REALLY DELETE?</h3>
                        <p style={{ color: '#666', marginBottom: '2rem', fontSize: '0.9rem' }}>
                            You are about to delete <strong>{patientToDelete.name}</strong>. <br />This action cannot be undone.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button
                                onClick={() => setPatientToDelete(null)}
                                className="btn btn-secondary"
                                style={{ flex: 1 }}
                            >
                                CANCEL
                            </button>
                            <button
                                onClick={() => handleDelete(patientToDelete._id)}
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

export default PatientList;
