import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../../styles/components/EmailVerification.css';

function EmailVerification() {
    const { user, resendVerificationEmail, checkEmailVerifcation, emailVerificationSent } = useAuth();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleResendVerification = async () => {
        setLoading(true);
        setError('');
        setMessage('');

        try{
            await resendVerificationEmail();
            setMessage('Verification email sent! Please check your email inbox.');
        } catch (err) {
            setError('Failed to send verification email. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleCheckVerification = async () => {
        setLoading(true);
        setError('');

        try {
            const isVerified = await checkEmailVerifcation();
            if (isVerified) {
                setMessage('Email verified successfully! Redirection...');
                setTimeout(() => {
                    navigate('/');
                }, 2000);
            } else {
                setMessage('Email not verified yet. Please check your inbox and click verification link.');
            }
        } catch (err) {
            setError('Error checking verification status.');
        } finally {
            setLoading(false);
        }
    };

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
                </div>
                
                {message && <div className="message success">{message}</div>}
                {error && <div className="message error">{error}</div>}

                <div className="verification-actions">
                    <button
                        onClick={handleResendVerification}
                        disabled={loading || emailVerificationSent}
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
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default EmailVerification;