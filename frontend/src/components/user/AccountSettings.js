import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { updateUserPassword } from '../../firebase/auth';
import '../../styles/components/AccountSettings.css';

function AccountSettings() {
    const { user } = useAuth();
    const [showChangePassword, setShowChangePassword] = useState(false);
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setMessage("New passwords don't match");
            setLoading(false);
            return;
        }

        if (passwordData.newPassword.length < 6) {
            setMessage("Password must be at least 6 characters");
            setLoading(false);
            return;
        }

        try {
            await updateUserPassword(passwordData.currentPassword, passwordData.newPassword);
            setMessage('Password updated successfully.');
            setPasswordData({currentPassword: '', newPassword: '', confirmPassword: ''});
            setShowChangePassword(false);
        } catch (error) {
            console.error('Password change error:', error);
            setMessage('Failed to change password. Please check your current password.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="account-settings">
            <h2>Account Settings</h2>
            <div className="setting-section">
                <h3>Change Password</h3>
                {!showChangePassword ? (
                    <button 
                        onClick={() => setShowChangePassword(true)}
                        className="change-password-btn"
                    >
                        Change Password
                    </button>
                ) : (
                    <form onSubmit={handlePasswordChange} className="password-form">
                        <input
                            type="password"
                            placeholder="Current Password"
                            value={passwordData.currentPassword}
                            onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                            required
                        />
                        <input
                            type="password"
                            placeholder="New Password"
                            value={passwordData.newPassword}
                            onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Confirm New Password"
                            value={passwordData.confirmPassword}
                            onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                            required
                        />
                        <div className="form-actions">
                            <button type="submit" disabled={loading}>
                                {loading ? 'Updating...' : 'Update Password'}
                            </button>
                            <button 
                                type="button" 
                                onClick={() => setShowChangePassword(false)}
                                className="cancel-btn"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>
            {message && (
                <div className={`message ${message.includes('success') ? 'success' : 'error'}`}>
                    {message}
                </div>
            )}
        </div>
    );
}

export default AccountSettings;