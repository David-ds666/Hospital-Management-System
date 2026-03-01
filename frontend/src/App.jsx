import { Routes, Route, Navigate } from 'react-router-dom';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import Login from './components/Login';
import AdminSignup from './components/AdminSignup';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import PatientList from './components/PatientList';
import AppointmentList from './components/AppointmentList';
import PatientForm from './components/PatientForm';
import Settings from './components/Settings';

function App() {
  const hasToken = !!localStorage.getItem('token');

  return (
    <div className={hasToken ? "app-wrapper" : "auth-wrapper"}>
      {hasToken && <Sidebar />}

      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={!hasToken ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path="/admin/signup" element={!hasToken ? <AdminSignup /> : <Navigate to="/dashboard" />} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={hasToken ? <Dashboard /> : <Navigate to="/login" />} />

        <Route path="/patients" element={hasToken ? <PatientList /> : <Navigate to="/login" />} />
        <Route path="/appointments" element={hasToken ? <AppointmentList /> : <Navigate to="/login" />} />
        <Route path="/patients/new" element={hasToken ? <PatientForm /> : <Navigate to="/login" />} />
        <Route path="/patients/edit/:id" element={hasToken ? <PatientForm /> : <Navigate to="/login" />} />

        <Route path="/users" element={hasToken ? <UserList /> : <Navigate to="/login" />} />
        <Route path="/users/new" element={hasToken ? <UserForm /> : <Navigate to="/login" />} />
        <Route path="/users/edit/:id" element={hasToken ? <UserForm /> : <Navigate to="/login" />} />

        <Route path="/settings" element={hasToken ? <Settings /> : <Navigate to="/login" />} />

        {/* Redirects */}
        <Route path="/" element={<Navigate to={hasToken ? "/dashboard" : "/login"} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
