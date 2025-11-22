import React from 'react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import '../../styles/components/PersonalListings.css'

function PersonalListings() {
    const { products } = useApp();
    const { user } = useAuth();

    // Filtering products to show only those listed by current user
    const userProducts = products.filter(product => product.sellerEmail === user.email);

    return (
        <div className="personal-listings">
            <div className="section-header">
                <h2>Your Listings</h2>
                <Link to="/add-product" className="add-product-link">+ Add New Product</Link>
            </div>
            {userProducts.length === 0 ? (
                <div className="no-listings">
                    <p>You have not listed any products yet.</p>
                    <Link to="/add-product" className="cta-button">List Your First Product</Link>
                </div>
            ) : (
                <div className="listings-grid">
                    {userProducts.map(product => (
                        <div key={product.id} className="listing-item">
                            <img src={product.image} alt={product.title} />
                            <div className="listing-info">
                                <h4>{product.title}</h4>
                                <p className="price">${product.price}</p>
                                <p className="category">{product.category}</p>
                                <Link to={`/edit-product/${product.id}`} className="edit-link">
                                    Edit
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default PersonalListings;