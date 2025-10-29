import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import '../../styles/components/ProductCard.css';

function ProductCard({ product }) {
    const { user } = useAuth();
    const { toggleFavorite, favorites, addToCart, removeProduct } = useApp();

    const isFavorite = favorites.includes(product.id);
    const isOwner = user && (
        user.email === product.seller ||
        user.email === product.sellerEmail
    );

    const handleDelete = () => {
        if(window.confirm('Are you sure you want to delete this listing?')){
            removeProduct(product.id);
        }
    };

    return (
        <div className="product-card">
            <div className="product-image">
                <img src={product.image} alt={product.title} />
                <button
                    className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                    ♥
                </button>
            </div>
            <div className="product-info">
                <h3>{product.title}</h3>
                <p className="price">${product.price}</p>
                <p className="category">{product.category}</p>
                <p className="description">{product.description}</p>
                <p className="seller">Sold by: {product.seller}</p>
                <p className="posted-date">Posted: {product.postedDate}</p>

                <div className="product-actions">
                    {!isOwner && user && (
                        <button
                            className="add-to-cart-btn"
                            onClick={() => addToCart(product)}
                        >
                            Add to Cart
                        </button>
                    )}
                    {isOwner && (
                        <div className="owner-action">
                            <Link to={`/edit-product/${product.id}`}>
                                <button className="edit-btn">Edit</button>
                            </Link>
                            <button
                                className="delete-btn"
                                onClick={handleDelete}
                            >
                                Delete
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProductCard;