import React, { useContext, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TicketContext } from '../context/TicketContext';
import { ArrowLeft, Clock, AlertCircle, Tag, MessageSquare, Briefcase } from 'lucide-react';
import toast from 'react-hot-toast';
import AnimatedPage from '../components/AnimatedPage';

const TicketDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { tickets, updateTicketStatus } = useContext(TicketContext);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => setLoading(false), 500);
    }, [id]);

    const ticket = tickets.find(t => t.id === id);

    if (!ticket && !loading) {
        return (
            <AnimatedPage style={{ textAlign: 'center', padding: '5rem 1rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>Ticket Not Found</h2>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>The ticket you're looking for doesn't exist.</p>
                <button className="btn-primary" onClick={() => navigate('/my-tickets')} style={{ marginTop: '1.5rem' }}>
                    Back to Tickets
                </button>
            </AnimatedPage>
        );
    }

    const handleStatusChange = (e) => {
        updateTicketStatus(ticket.id, e.target.value);
        toast.success(`Ticket status updated to ${e.target.value}`);
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div className="loading-spinner-primary"></div>
                <p style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Loading Ticket Details...</p>
            </div>
        );
    }

    const date = new Date(ticket.createdAt);
    const formattedDate = date.toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
    });

    return (
        <AnimatedPage>
            <div style={{ marginBottom: '1.5rem' }}>
                <button
                    onClick={() => navigate(-1)}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontWeight: 500 }}
                    className="btn-icon"
                >
                    <ArrowLeft size={18} />
                    Back
                </button>
            </div>

            <div className="dashboard-grid" style={{ alignItems: 'start' }}>
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{ticket.title}</h2>
                                <span className={`badge badge-${ticket.status.toLowerCase().replace(' ', '-')}`}>
                                    {ticket.status}
                                </span>
                            </div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Ticket ID: <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{ticket.id}</span></p>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>Update Status:</label>
                            <select
                                className="form-input"
                                style={{ py: '0.5rem', width: 'auto' }}
                                value={ticket.status}
                                onChange={handleStatusChange}
                            >
                                <option value="Open">Open</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Resolved">Resolved</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <MessageSquare size={18} color="var(--primary)" />
                            Description
                        </h3>
                        <div style={{
                            backgroundColor: '#F8FAFC',
                            padding: '1.5rem',
                            borderRadius: '0.75rem',
                            border: '1px solid var(--border-color)',
                            whiteSpace: 'pre-wrap',
                            color: 'var(--text-primary)',
                            lineHeight: 1.6,
                            fontSize: '0.95rem',
                            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)'
                        }}>
                            {ticket.description}
                        </div>
                    </div>
                </div>

                {/* Sidebar Info Card */}
                <div className="card" style={{ backgroundColor: '#F8FAFC' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>Ticket Info</h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                            <div style={{ color: 'var(--primary)', backgroundColor: '#EEF2FF', padding: '0.6rem', borderRadius: '0.5rem' }}><Clock size={18} /></div>
                            <div>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 600 }}>Created Date</p>
                                <p style={{ fontWeight: 500, fontSize: '0.875rem', marginTop: '0.25rem' }}>{formattedDate}</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                            <div style={{ color: 'var(--warning)', backgroundColor: '#FEF3C7', padding: '0.6rem', borderRadius: '0.5rem' }}><AlertCircle size={18} /></div>
                            <div>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 600 }}>Priority</p>
                                <div style={{ marginTop: '0.35rem' }}>
                                    <span className={`badge badge-${ticket.priority.toLowerCase()}`}>
                                        {ticket.priority}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                            <div style={{ color: 'var(--info)', backgroundColor: '#DBEAFE', padding: '0.6rem', borderRadius: '0.5rem' }}><Tag size={18} /></div>
                            <div>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 600 }}>Category</p>
                                <p style={{ fontWeight: 500, fontSize: '0.875rem', marginTop: '0.25rem' }}>{ticket.category}</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                            <div style={{ color: 'var(--success)', backgroundColor: '#D1FAE5', padding: '0.6rem', borderRadius: '0.5rem' }}><Briefcase size={18} /></div>
                            <div>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 600 }}>Assignee</p>
                                <p style={{ fontWeight: 500, fontSize: '0.875rem', marginTop: '0.25rem' }}>Unassigned</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AnimatedPage>
    );
};

export default TicketDetails;
