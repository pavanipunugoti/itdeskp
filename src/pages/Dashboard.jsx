import React, { useContext, useState, useEffect } from 'react';
import { TicketContext } from '../context/TicketContext';
import { Ticket, Clock, CheckCircle, Database, Plus, List, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import AnimatedPage from '../components/AnimatedPage';
import { motion } from 'framer-motion';

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.1,
            duration: 0.5,
            ease: [0.25, 1, 0.5, 1]
        }
    })
};

const Dashboard = () => {
    const { tickets } = useContext(TicketContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    const total = tickets.length;
    const open = tickets.filter(t => t.status === 'Open').length;
    const inProgress = tickets.filter(t => t.status === 'In Progress').length;
    const resolved = tickets.filter(t => t.status === 'Resolved').length;

    useEffect(() => {
        // Simulate data fetching
        setTimeout(() => {
            setLoading(false);
        }, 800);
    }, []);

    const activityData = [
        { name: 'Mon', tickets: 2 },
        { name: 'Tue', tickets: 5 },
        { name: 'Wed', tickets: 3 },
        { name: 'Thu', tickets: 7 },
        { name: 'Fri', tickets: 4 },
        { name: 'Sat', tickets: 1 },
        { name: 'Sun', tickets: Math.max(0, total - 22) },
    ];

    if (loading) {
        return (
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div className="loading-spinner-primary"></div>
                <p style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Loading Dashboard Data...</p>
            </div>
        );
    }

    return (
        <AnimatedPage>
            {/* Quick Actions Header */}
            <div style={{ display: 'flex', justifyContent: 'flex-start', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <button className="btn-primary" onClick={() => navigate('/create-ticket')}>
                    <Plus size={18} /> New Ticket
                </button>
                <button className="btn-secondary" onClick={() => navigate('/my-tickets')}>
                    <List size={18} /> View All Tickets
                </button>
            </div>

            <div className="stats-grid">
                {[
                    { icon: Database, bg: '#EEF2FF', color: '#4F46E5', label: 'Total Tickets', value: total },
                    { icon: Ticket, bg: '#DBEAFE', color: '#1D4ED8', label: 'Open Tickets', value: open },
                    { icon: Clock, bg: '#FEF3C7', color: '#D97706', label: 'In Progress', value: inProgress },
                    { icon: CheckCircle, bg: '#D1FAE5', color: '#059669', label: 'Resolved', value: resolved }
                ].map((stat, i) => (
                    <motion.div key={i} custom={i} initial="hidden" animate="visible" variants={cardVariants} className="card stat-card">
                        <div className="stat-icon" style={{ backgroundColor: stat.bg, color: stat.color }}>
                            <stat.icon size={26} strokeWidth={2.5} />
                        </div>
                        <div className="stat-info">
                            <h3>{stat.label}</h3>
                            <p>{stat.value}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="dashboard-grid">
                <motion.div custom={4} initial="hidden" animate="visible" variants={cardVariants} className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Weekly Activity</h2>
                    </div>
                    <div style={{ height: '300px', width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip cursor={{ fill: '#F1F5F9' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                                <Bar dataKey="tickets" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <motion.div custom={5} initial="hidden" animate="visible" variants={cardVariants} className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Recent Actions</h2>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {tickets.slice(0, 4).map((ticket, idx) => (
                            <div key={ticket.id} onClick={() => navigate(`/tickets/${ticket.id}`)} style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                paddingBottom: '1rem', borderBottom: idx !== 3 ? '1px solid var(--border-color)' : 'none',
                                cursor: 'pointer', transition: 'all 0.2s ease', padding: '0.5rem', borderRadius: '0.5rem'
                            }} className="hover-list-item">
                                <div>
                                    <p style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>{ticket.title}</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                        <span style={{ color: 'var(--primary)', fontWeight: 500 }}>{ticket.id}</span> • {ticket.status}
                                    </p>
                                </div>
                                <ArrowRight size={16} color="var(--text-secondary)" />
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            <style>{`
        .hover-list-item:hover {
          background-color: #F8FAFC;
          transform: translateX(4px);
        }
      `}</style>
        </AnimatedPage>
    );
};

export default Dashboard;
