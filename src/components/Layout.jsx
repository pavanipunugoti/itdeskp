import React, { useContext, useState } from 'react';
import { Outlet, useNavigate, Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Search, Menu, UserCircle, LogIn, UserPlus, ChevronDown, List, PlusCircle, LogOut } from 'lucide-react';
import { TicketContext } from '../context/TicketContext';
import { AuthContext } from '../context/AuthContext';

const Layout = () => {
    const { searchQuery, setSearchQuery } = useContext(TicketContext);
    const { currentUser, logout } = useContext(AuthContext);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        setDropdownOpen(false);
        navigate('/login');
    };

    return (
        <div className="app-container fade-in">
            <Sidebar isOpen={sidebarOpen} toggleSidebar={setSidebarOpen} />

            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 15 }}
                    className="desktop-only"
                ></div>
            )}

            <main className="main-content">
                <header className="page-header">
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <button className="mobile-menu-btn" onClick={() => setSidebarOpen(true)}>
                            <Menu size={20} />
                        </button>
                        <div>
                            <h1 className="page-title">Support Portal</h1>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Internal IT services</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', flexGrow: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
                        <div className="search-bar">
                            <Search size={18} color="var(--text-secondary)" />
                            <input
                                type="text"
                                placeholder="Search ticket ID or Title..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        {currentUser ? (
                            <div className="profile-dropdown-container">
                                <button
                                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', borderRadius: '0.5rem' }}
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                >
                                    <UserCircle size={28} color="var(--primary)" />
                                    <span className="desktop-only">{currentUser.name}</span>
                                    <ChevronDown size={16} />
                                </button>

                                {dropdownOpen && (
                                    <>
                                        <div
                                            style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                                            onClick={() => setDropdownOpen(false)}
                                        ></div>
                                        <div className="profile-dropdown" style={{ zIndex: 50 }}>
                                            <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>
                                                <p style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.875rem' }}>{currentUser.name}</p>
                                                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textOverflow: 'ellipsis', overflow: 'hidden' }}>{currentUser.email}</p>
                                            </div>
                                            <button className="dropdown-item" onClick={() => { setDropdownOpen(false); navigate('/my-tickets'); }}>
                                                <List size={16} /> My Tickets
                                            </button>
                                            <button className="dropdown-item" onClick={() => { setDropdownOpen(false); navigate('/create-ticket'); }}>
                                                <PlusCircle size={16} /> Create Ticket
                                            </button>
                                            <button className="dropdown-item text-danger" onClick={handleLogout}>
                                                <LogOut size={16} /> Logout
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ) : (
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button className="btn-secondary" onClick={() => navigate('/login')} style={{ padding: '0.5rem 1rem' }}>
                                    <LogIn size={16} /> Login
                                </button>
                                <button className="btn-primary" onClick={() => navigate('/signup')} style={{ padding: '0.5rem 1rem' }}>
                                    <UserPlus size={16} /> Sign Up
                                </button>
                            </div>
                        )}
                    </div>
                </header>

                <div className="content-area">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
