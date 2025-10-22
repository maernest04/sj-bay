import React from 'react';
import { Redirect } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Register from '../components/auth/Register';
import '../styles/components/AuthPage.css';

function RegisterPage() {
    const { user } = useAuth();

    if(user) {
        return <Redirect to="/" />;
    }

    return (
        <div className="auth-page">
            <Register />
        </div>
    );
}

export default RegisterPage;