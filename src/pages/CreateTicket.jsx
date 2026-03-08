import React, { useState, useContext, useEffect } from 'react';
import { TicketContext } from '../context/TicketContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Send, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import AnimatedPage from '../components/AnimatedPage';

const CreateTicket = () => {
    const { addTicket } = useContext(TicketContext);
    const { currentUser } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!currentUser) {
            toast.error('You must be logged in to create a ticket.');
            navigate('/login');
        }
    }, [currentUser, navigate]);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'Low',
        category: 'Hardware',
    });

    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!currentUser) return;
        setLoading(true);

        setTimeout(() => {
            addTicket({
                ...formData,
                author: currentUser.name,
                authorEmail: currentUser.email
            });
            setLoading(false);
            toast.success('Ticket created successfully!');
            navigate('/my-tickets');
        }, 800);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    if (!currentUser) return null;

    return (
        <AnimatedPage className="" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="card">
                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)' }}>Submit New Ticket</h2>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem', fontSize: '0.875rem' }}>
                        Provide details about the issue you are facing. Requesting as <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{currentUser.name}</span>.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Ticket Title</label>
                        <input
                            type="text"
                            name="title"
                            className="form-input"
                            placeholder="Brief summary of the issue (e.g. Cannot connect to Wi-Fi)"
                            required
                            value={formData.title}
                            onChange={handleChange}
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        <div>
                            <label className="form-label">Category</label>
                            <select
                                name="category"
                                className="form-input"
                                value={formData.category}
                                onChange={handleChange}
                            >
                                <option value="Network">Network</option>
                                <option value="Software">Software</option>
                                <option value="Hardware">Hardware</option>
                                <option value="Access Issue">Access Issue</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label className="form-label">Priority</label>
                            <select
                                name="priority"
                                className="form-input"
                                value={formData.priority}
                                onChange={handleChange}
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Issue Description</label>
                        <textarea
                            name="description"
                            className="form-input"
                            rows="6"
                            placeholder="Detailed description of the problem, error messages, and steps required to reproduce..."
                            required
                            value={formData.description}
                            onChange={handleChange}
                        ></textarea>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2.5rem' }}>
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => navigate(-1)}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={loading}
                            style={{ minWidth: '160px', height: '44px' }}
                        >
                            {loading ? <span className="loading-spinner"></span> : (
                                <>
                                    <Send size={18} />
                                    Submit Ticket
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </AnimatedPage>
    );
};

export default CreateTicket;
