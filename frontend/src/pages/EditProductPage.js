import React from "react";
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import ProductForm from "../components/products/ProductForm";

function EditProductPage() {
    const { user } = useAuth();
    const { products, editProduct } = useApp();
    const history = useNavigate();
    const { id } = useParams();
    const productId = parseInt(id);

    // If user is not logged in, then redirect to user login page
    if(!user) {
        return <Navigate to="/login" />;
    }

    const product = products.find(p => p.id === productId);

    if(!product) {
        return <div>Product not found</div>;
    }

    if(user.email !== product.seller){
        return <div>You don't have permission to edit this product</div>;
    }

    const handleSubmit = (updatedProduct) => {
        editProduct(productId, updatedProduct);
        history.push('/');
    };

    const handleCancel = () => {
        history.goBack();
    };

    return (
        <div className="edit-product-page">
            <ProductForm
                product={product}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
            />
        </div>
    );
}

export default EditProductPage;