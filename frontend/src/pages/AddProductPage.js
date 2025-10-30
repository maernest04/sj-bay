import React from "react";
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import ProductForm from '../components/products/ProductForm';

function AddProductPage() {
    const { user } = useAuth();     // Get current user form
    const { addProduct } = useApp();
    const navigate = useNavigate();

    // If user is not logged in, then redirect to user login page
    if(!user) {
        return <Navigate to="/login" />;
    }

    if (user && !user.emailVerified) {
        return (
            <div>
                <h2>Email Verification Required</h2>
                <p>Please verify your SJSU email before listing products.</p>
                <Link to="/verify-email">Verify Email</Link>
            </div>
        );
    }

    const handleSubmit = (productData) => {
        // Attach user info to product before saving
        const newProduct = {
            ...productData,
            seller: user?.name || user?.email || "Unknown Seller",
            sellerEmail: user?.email || "unknown@sjsu.edu",
        };
        addProduct(productData);
        navigate('/');
    };

    const handleCancel = () => {
        navigate(-1);
    }

    return (
        <div className="add-product-page">
            <ProductForm
                onSubmit={handleSubmit}
                onCancel={handleCancel}
            />
        </div>
    );
}

export default AddProductPage;