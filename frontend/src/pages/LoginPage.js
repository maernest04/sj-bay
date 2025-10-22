import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Login from '../components/auth/Login';
import '../styles/pages/AuthPage.css';

function LoginPage() {
    const { user } = useAuth();

    if(user) {
        return <Navigate to="/" />;
    }

    return (
        <div className="auth-page">
            <Login />
        </div>
    );
}

export default LoginPage;