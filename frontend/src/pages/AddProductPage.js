import React from "react";
import { Navigate, useNavigate } from 'react-router-dom';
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