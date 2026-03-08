import React from 'react';
import AnimatedPage from '../components/AnimatedPage';

const Settings = () => {
    return (
        <AnimatedPage>
            <div className="card">
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem' }}>Portal Settings</h2>

                <div className="form-group">
                    <label className="form-label">Email Notifications</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                        <input type="checkbox" id="emailNotif" defaultChecked style={{ width: '1rem', height: '1rem' }} />
                        <label htmlFor="emailNotif" style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                            Receive emails for ticket status updates.
                        </label>
                    </div>
                </div>

                <div className="form-group" style={{ marginTop: '2rem' }}>
                    <label className="form-label">Theme Preference</label>
                    <select className="form-input" style={{ maxWidth: '300px' }} defaultValue="light">
                        <option value="light">Light Mode (Default)</option>
                        <option value="system">System Default</option>
                    </select>
                </div>

                <button className="btn-primary" style={{ marginTop: '1rem' }}>
                    Save Preferences
                </button>
            </div>
        </AnimatedPage>
    );
};

export default Settings;
