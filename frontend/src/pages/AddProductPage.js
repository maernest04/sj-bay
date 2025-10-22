import React from "react";
import { Redirect, useHistory } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import ProductForm from '../components/products/ProductForm';

function AddProductPage() {
    const { user } = useAuth();
    const { addProduct } = useApp();
    const history = useHistory();

    // If user is not logged in, then redirect to user login page
    if(!user) {
        return <Redirect to="/login" />;
    }

    const handleSubmit = (productData) => {
        addProduct(productData);
        history.push('/');
    };

    return (
        <div className="add-product-page">
            <ProductForm onSubmit={handleSubmit} />
        </div>
    );
}

export default AddProductPage;