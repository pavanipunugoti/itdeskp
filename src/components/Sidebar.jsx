import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, List, Settings as SettingsIcon, LogOut, MonitorSmartphone } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const navigate = useNavigate();
    const { currentUser, logout } = useContext(AuthContext);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
            <div className="sidebar-brand">
                <MonitorSmartphone size={32} />
                <span>IT Help Desk</span>
            </div>

            <nav className="nav-menu">
                <NavLink
                    to="/"
                    onClick={() => toggleSidebar(false)}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                    <LayoutDashboard size={20} />
                    Dashboard
                </NavLink>

                {currentUser && (
                    <>
                        <NavLink
                            to="/create-ticket"
                            onClick={() => toggleSidebar(false)}
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        >
                            <PlusCircle size={20} />
                            Create Ticket
                        </NavLink>

                        <NavLink
                            to="/my-tickets"
                            onClick={() => toggleSidebar(false)}
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        >
                            <List size={20} />
                            My Tickets
                        </NavLink>

                        <NavLink
                            to="/settings"
                            onClick={() => toggleSidebar(false)}
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        >
                            <SettingsIcon size={20} />
                            Settings
                        </NavLink>

                        <button onClick={handleLogout} className="nav-link logout">
                            <LogOut size={20} />
                            Logout
                        </button>
                    </>
                )}
            </nav>
        </aside>
    );
};

export default Sidebar;
