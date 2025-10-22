import React from "react";
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Favorites from '../components/user/Favorites';

function FavoritesPage() {
    const { user } = useAuth();

    // If user is not logged in, then redirect to user login page
    if(!user) {
        return <Navigate to="/login" />;
    }

    return <Favorites />;
}

export default FavoritesPage;