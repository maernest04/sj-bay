import React from "react";
import { Navigate } from 'react-router-dom';
import { useAuth } from "../contexts/AuthContext";
import Cart from '../components/user/Cart';

function CartPage() {
    const { user } = useAuth();

    if(!user) {
        return <Navigate to="/login" />;
    }

    return <Cart />;
}

export default CartPage;