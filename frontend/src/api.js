import axios from "axios";

// Determine base URL depending on environment, or just hardcode to backend for now
const API_URL = "http://localhost:5001/api/users"; // Since backend is on 5001

// In a real app we'd get the token from localStorage here and pass it in headers
// For testing pure CRUD, we'll assume admin interaction if protected, or we can just mock the token
// Actually the backend routes for full CRUD are protected and require 'admin' role. 
// For demonstration of CRUD without full login flow, we'd need a token, but I will provide standard axios calls.
// Wait, the backend requires a token for get all users and edit users. We need a way to login. 
// Let's also include auth login
const AUTH_URL = "http://localhost:5001/api/auth";

const getAuthConfig = () => {
    const token = localStorage.getItem("token");
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

export const loginApi = async (email, password) => {
    const response = await axios.post(`${AUTH_URL}/login`, { email, password });
    if (response.data.token) {
        localStorage.setItem("token", response.data.token);
    }
    return response.data;
};

export const registerApi = async (name, email, password, role, adminCode) => {
    const response = await axios.post(`${AUTH_URL}/register`, { name, email, password, role, adminCode });
    return response.data;
};

// Appointment API functions
const APPOINTMENT_URL = "http://localhost:5001/api/appointments";

export const getAppointmentsApi = async () => {
    const response = await axios.get(APPOINTMENT_URL, getAuthConfig());
    return response.data;
};

export const createAppointmentApi = async (data) => {
    const response = await axios.post(APPOINTMENT_URL, data, getAuthConfig());
    return response.data;
};

export const deleteAppointmentApi = async (id) => {
    const response = await axios.delete(`${APPOINTMENT_URL}/${id}`, getAuthConfig());
    return response.data;
};

// Patient API functions
const PATIENT_URL = "http://localhost:5001/api/patients";

export const getPatients = async () => {
    const response = await axios.get(PATIENT_URL, getAuthConfig());
    return response.data;
};

export const getPatient = async (id) => {
    const response = await axios.get(`${PATIENT_URL}/${id}`, getAuthConfig());
    return response.data;
};

export const createPatient = async (patientData) => {
    const response = await axios.post(PATIENT_URL, patientData, getAuthConfig());
    return response.data;
};

export const updatePatient = async (id, patientData) => {
    const response = await axios.put(`${PATIENT_URL}/${id}`, patientData, getAuthConfig());
    return response.data;
};

export const deletePatient = async (id) => {
    const response = await axios.delete(`${PATIENT_URL}/${id}`, getAuthConfig());
    return response.data;
};

export const getUsers = async () => {
    const response = await axios.get(API_URL, getAuthConfig());
    return response.data;
};

export const getUserById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`, getAuthConfig());
    return response.data;
};

export const createUser = async (userData) => {
    // Since we also have register, we can just use register for creating a new user.
    // Admin might want to create a user directly.
    return registerApi(userData.name, userData.email, userData.password, userData.role);
};

export const updateUser = async (id, userData) => {
    const response = await axios.put(`${API_URL}/${id}`, userData, getAuthConfig());
    return response.data;
};

export const deleteUser = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, getAuthConfig());
    return response.data;
};

export const getDashboardStats = async () => {
    const response = await axios.get(`${API_URL}/stats`, getAuthConfig());
    return response.data;
};

export const getProfile = async () => {
    const response = await axios.get(`${API_URL}/profile`, getAuthConfig());
    return response.data;
};

export const updateProfile = async (userData) => {
    const response = await axios.put(`${API_URL}/profile`, userData, getAuthConfig());
    return response.data;
};
