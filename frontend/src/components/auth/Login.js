import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/components/Auth.css';

function Login({ onLoginSuccess }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        // Basic Validation: If there is no input in email or password
        if(!email || !password){
            setError('Please fill in all fields');
            setIsLoading(false);
            return;
        }
        // If not an SJSU email address
        if(!email.endsWith('@sjsu.edu')){
            setError('Please use an SJSU email address');
            setIsLoading(false);
            return;
        }

        try{
            // Simulating API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // For demo, just log the user in without real authentication
            login({ email, name: email.split('@')[0]});

            if(onLoginSuccess) {
                onLoginSuccess();
            }
        } catch (err) {
            setError('Failed to login. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <h2>Login to SJ-Bay</h2>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleSubmit} className="auth-form">
                <input 
                    type="email"
                    placeholder="SJSU email"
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
                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Logging in...' : 'Login'}
                </button>
            </form>
            <p>Don't have an account? <Link to="/register">Register here</Link></p>
        </div>
    );
}

export default Login;