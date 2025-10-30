import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../../styles/components/EmailVerification.css';

function EmailVerification() {
    const { user, resendVerificationEmail, checkEmailVerification, emailVerificationSent } = useAuth();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        // Auto check verification status when component mounts
        const checkInitialStatus = async () => {
            if (user && !user.emailverified) {
                try {
                    const isVerified = await checkEmailVerification();
                    if (isVerified){
                        navigate('/');
                    }
                } catch (error) {
                    console.log('Auto-check failed, manual check required');
                }
            }
        };
        checkInitialStatus();
    }, [user, checkEmailVerification, navigate]);

    const handleResendVerification = async () => {
        setLoading(true);
        setError('');
        setMessage('');

        try{
            const success = await resendVerificationEmail();
            if (success) {
                setMessage('Verification email sent. Please check your inbox (including spam folder).');
            } else {
                setError('No user is currently signed in.');
            }
        } catch (err) {
            console.error('Resend error:', err);
            setError(err.message || 'Failed to send verification email. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleCheckVerification = async () => {
        setLoading(true);
        setError('');
        setMessage('');

        try {
            console.log('Checking verification status...');
            const isVerified = await checkEmailVerification();

            if (isVerified) {
                setMessage('Email verified successfully! Redirection...');
                // Wait a moment to show success message, then redirect
                setTimeout(() => {
                    navigate('/');
                }, 2000);
            } else {
                setMessage('Email not verified yet. Please check your inbox and click verification link. If you just clicked the link, try logging out and back in.');

                // Suggest manual refresh as fallback
                setTimeout(() => {
                    setMessage(prev => prev + ' You can also try refreshing the page.');
                }, 3000);
            }
        } catch (err) {
            console.error('Check verification error:', err);
            setError('Error checking verification status. Please try refreshing the page or logging out and back in.');
        } finally {
            setLoading(false);
        }
    };

    const handleManualRefresh = () => {
        window.location.reload();
    };

    const handleLogoutAndLogin = () => {
        navigate('/login');
    }

    if (!user) {
        navigate('/login');
        return null;
    }

    if (user.emailverified) {
        navigate('/');
        return null;
    }

    return (
        <div className="email-verification-container">
            <div className="email-verification-card">
                <h2>Verify Your SJSU Email</h2>
                <div className="verification-info">
                    <p>
                        A verification email has been sent to: <strong>{user.email}</strong>
                    </p>
                    <p>
                        Please check your inbox and click the verification link to confirm this is your SJSU email address.
                    </p>
                    <p style={{ fontSize: '0.9rem', color: '#666'}}>
                        <strong>Note:</strong> After clicking the verification link, you may need to refesh this page or log out and back in.
                    </p>
                </div>
                
                {message && (
                    <div className={`message ${message.includes('successfully') ? 'success' : 'info'}`}>
                        {message}
                    </div>
                )}
                {error && <div className="message error">{error}</div>}

                <div className="verification-actions">
                    <button
                        onClick={handleResendVerification}
                        disabled={loading}
                        className="resend-btn"
                    >
                        {loading ? 'Sending...' : 'Resend Verification Email'}
                    </button>

                    <button
                        onClick={handleCheckVerification}
                        disabled={loading}
                        className="check-btn"
                    >
                        {loading ? 'Checking...' : 'I have verified my email'}
                    </button>

                    <div className="secondary-actions">
                        <button
                            onClick={handleManualRefresh}
                            className="refresh-btn"
                        >
                            Refresh Page
                        </button>

                        <button
                            onClick={handleLogoutAndLogin}
                            className="logout-btn"
                        >
                            Logout & Login Again
                        </button>
                    </div>

                    <button
                        onClick={() => navigate('/')}
                        className="continue-btn"
                    >
                        Continue to Marketplace
                    </button>
                </div>

                <div className="verification-help">
                    <h4>Didn't receive the email?</h4>
                    <ul>
                        <li>Check your spam or junk folder</li>
                        <li>Make sure you used your <strong>@sjsu.edu</strong> email</li>
                        <li>Wait a few minutes and try again</li>
                        <li>After clicking the verification link, regresh this page</li>
                        <li>Try logging out and back in if verification doesn't update</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default EmailVerification;