import React, { useContext, useEffect, useState } from 'react';
import { TicketContext } from '../context/TicketContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Eye, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import AnimatedPage from '../components/AnimatedPage';
import { motion } from 'framer-motion';

const MyTickets = () => {
    const { filteredTickets, filterStatus, setFilterStatus, deleteTicket } = useContext(TicketContext);
    const { currentUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!currentUser) {
            toast.error('You must be logged in to view your tickets.');
            navigate('/login');
        }
    }, [currentUser, navigate]);

    useEffect(() => {
        setLoading(true);
        setTimeout(() => setLoading(false), 600);
    }, [filterStatus]);

    if (!currentUser) return null;

    // Only show tickets created by the logged-in user
    const userTickets = filteredTickets.filter(t => t.authorEmail === currentUser.email);

    const handleEdit = (e, id) => {
        e.stopPropagation();
        toast.error("Edit mode not implemented in this demo.");
        navigate(`/tickets/${id}`);
    };

    const handleDelete = (e, id) => {
        e.stopPropagation();
        deleteTicket(id);
        toast.success("Ticket deleted successfully.");
    };

    return (
        <AnimatedPage>
            <div className="card" style={{ padding: 0 }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>My Support Tickets</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                        View and manage all IT requests created by you ({currentUser.name})
                    </p>
                </div>

                <div className="tabs-container">
                    {['All', 'Open', 'In Progress', 'Resolved'].map(tab => (
                        <div
                            key={tab}
                            className={`tab ${filterStatus === tab ? 'active' : ''}`}
                            onClick={() => setFilterStatus(tab)}
                        >
                            {tab} Ticket{tab === 'All' ? 's' : ''}
                        </div>
                    ))}
                </div>

                {loading ? (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
                        <div className="loading-spinner-primary"></div>
                    </div>
                ) : (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="table-container" style={{ border: 'none', borderRadius: '0 0 1rem 1rem' }}>
                        <table>
                            <thead>
                                <tr>
                                    <th>Ticket ID</th>
                                    <th>Title</th>
                                    <th>Priority</th>
                                    <th>Status</th>
                                    <th>Created Date</th>
                                    <th style={{ textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {userTickets.map(ticket => {
                                    const date = new Date(ticket.createdAt);
                                    const formattedDate = date.toLocaleDateString('en-US', {
                                        year: 'numeric', month: 'short', day: 'numeric'
                                    });

                                    return (
                                        <tr key={ticket.id} onClick={() => navigate(`/tickets/${ticket.id}`)} style={{ cursor: 'pointer' }}>
                                            <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{ticket.id}</td>
                                            <td style={{ fontWeight: 500 }}>{ticket.title}</td>
                                            <td>
                                                <span className={`badge badge-${ticket.priority.toLowerCase()}`}>
                                                    {ticket.priority}
                                                </span>
                                            </td>
                                            <td>
                                                <span className={`badge badge-${ticket.status.toLowerCase().replace(' ', '-')}`}>
                                                    {ticket.status}
                                                </span>
                                            </td>
                                            <td style={{ color: 'var(--text-secondary)' }}>{formattedDate}</td>
                                            <td>
                                                <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                                                    <button className="btn-icon" title="View details" onClick={(e) => { e.stopPropagation(); navigate(`/tickets/${ticket.id}`); }}>
                                                        <Eye size={18} />
                                                    </button>
                                                    <button className="btn-icon" title="Edit ticket" onClick={(e) => handleEdit(e, ticket.id)}>
                                                        <Edit size={18} />
                                                    </button>
                                                    <button className="btn-icon" style={{ color: 'var(--danger)' }} title="Delete ticket" onClick={(e) => handleDelete(e, ticket.id)}>
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}

                                {userTickets.length === 0 && (
                                    <tr>
                                        <td colSpan={6} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                                            <div style={{ fontSize: '1.125rem', marginBottom: '0.5rem', fontWeight: 500 }}>No tickets found</div>
                                            <p>There are no tickets matching your current filters.</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </motion.div>
                )}
            </div>
        </AnimatedPage>
    );
};

export default MyTickets;
