import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Register from '../components/auth/Register';
import '../styles/pages/AuthPage.css';

function RegisterPage() {
    const { user } = useAuth();

    if(user) {
        return <Navigate to="/" />;
    }

    return (
        <div className="auth-page">
            <Register />
        </div>
    );
}

export default RegisterPage;