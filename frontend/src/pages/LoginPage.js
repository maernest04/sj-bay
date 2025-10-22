import React from 'react';
import { Redirect } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Login from '../components/auth/Login';
import '../styles/AuthPage.css';

function LoginPage() {
    const { user } = useAuth();

    if(user) {
        return <Redirect to="/" />;
    }

    return (
        <div className="auth-page">
            <Login />
        </div>
    );
}

export default LoginPage;