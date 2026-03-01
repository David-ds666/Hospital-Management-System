import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Sidebar = () => {
    const { isDarkMode, toggleTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = [
        { path: '/dashboard', label: 'DASHBOARD', icon: '📊' },
        { path: '/patients', label: 'PATIENTS', icon: '👤' },
        { path: '/appointments', label: 'APPOINTMENTS', icon: '📅' },
        { path: '/users', label: 'HOSPITAL STAFF', icon: '🏥' },
        { path: '/settings', label: 'SETTINGS', icon: '⚙️' },
    ];

    const handleLogout = () => {
        localStorage.removeItem('token');
        window.location.href = '/login';
    };

    return (
        <>
            {/* Toggle Button */}
            <button
                className={`sidebar-toggle ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Sidebar"
            >
                <div className="hamburger">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </button>

            {/* Backdrop for closing on click outside */}
            {isOpen && <div className="sidebar-backdrop" onClick={() => setIsOpen(false)}></div>}

            {/* Sidebar Drawer */}
            <aside className={`drawer-sidebar ${isOpen ? 'open' : ''}`}>
                <div className="drawer-header">
                    <h3>HMS</h3>
                    <p>HOSPITAL MANAGEMENT</p>
                </div>

                <nav className="drawer-nav">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            className={`drawer-item ${location.pathname === item.path ? 'active' : ''}`}
                        >
                            <span className="drawer-icon">{item.icon}</span>
                            <div className="drawer-text">
                                <span className="label">{item.label}</span>
                                <span className="sub-label">Manage {item.label.toLowerCase()} data</span>
                            </div>
                        </Link>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <button onClick={toggleTheme} className="sidebar-item" style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', width: '100%', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ fontSize: '1.2rem' }}>{isDarkMode ? '☀️' : '🌙'}</span>
                        <span style={{ fontWeight: '600', letterSpacing: '1px' }}>{isDarkMode ? 'LIGHT MODE' : 'DARK MODE'}</span>
                    </button>
                    <button onClick={handleLogout} className="sidebar-item logout" style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', width: '100%', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ fontSize: '1.2rem' }}>🚪</span>
                        <span style={{ fontWeight: '600', letterSpacing: '1px' }}>LOGOUT</span>
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
