import React, { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/components/Auth.css';

function Register({ onRegisterSuccess }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { register, pendingVerification, emailVerificationSent } = useAuth();
    const navigate = useNavigate();

    // Redirect when verification is needed
    useEffect(() => {
        console.log('Register component - pendingVerification:', pendingVerification);
        console.log('Register component - emailVeirifcationSent:', emailVerificationSent);

        if(pendingVerification || emailVerificationSent) {
            console.log('Redirecting to verification page...');
            navigate('/verify-email');
        }
    }, [pendingVerification, emailVerificationSent, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        // Email and pass validation checks
        console.log('Email value:', email, 'Type:', typeof email);
        console.log('Password value:', password, 'Type:', typeof password);

        if (typeof email !== 'string' || typeof password !== 'string') {
            setError('Invalid input format');
            return;
        }

        // Validation
        if(!email || !password || !confirmPassword) {
            setError('Please fill in all fields');
            setIsLoading(false);
            return;
        }

        if(!email.endsWith('@sjsu.edu')) {
            setError('Please use an SJSU email address');
            setIsLoading(false);
            return;
        }

        if(password !== confirmPassword){
            setError("Password don't match");
            setIsLoading(false);
            return;
        }

        if(password.length < 6) {
            setError("Password should be at least 6 characters");
            setIsLoading(false);
            return;
        }

        try {
            await register(email, password);
            navigate('/');
        } catch (err) {
            // Handling Firebase auth errors
            if(err.code === 'auth/email-already-in-use'){
                setError('This email is already registered. Please login instead.');
            } else if (err.code === 'auth/weak-password'){
                setError('Password should be at least 6 characters');
            } else if (err.code === 'auth/invalid-email'){
                setError('Invalid email address');
            } else {
                setError('Failed to create account. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }

    };

    return (
        <div className="auth-container">
            <h2>Register for SJ-Bay</h2>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleSubmit} className="auth-form">
                <input
                    type="email"
                    placeholder="SJSU Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />
                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Registering...' : 'Register'}
                </button>
            </form>
            <p>Already have an account? <Link to="/login">Login here</Link></p>
        </div>
    );
}

export default Register;