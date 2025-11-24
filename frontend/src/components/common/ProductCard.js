import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import { useNavigate } from 'react-router-dom';
import '../../styles/components/ProductCard.css';

function ProductCard({ product }) {
    const { user } = useAuth();
    const { toggleFavorite, favorites, addToCart, removeProduct, cart } = useApp();
    const [isExpanded, setIsExpanded] = useState(false);
    const navigate = useNavigate();

    // Is favorite status
    const isFavorite = favorites.includes(product.id);
    // Is owner status
    const isOwner = user && (
        user.email === product.seller ||
        user.email === product.sellerEmail
    );
    // Is sold status
    const isSold = product.status === 'sold';
    // Is in cart status so user cannot add more than once
    const isInCart = cart.some(item => item.id === product.id);

    const handleDelete = () => {
        if(window.confirm('Are you sure you want to delete this listing?')){
            removeProduct(product.id);
        }
    };

    // Used for setting description view limits
    const MAX_PREVIEW_LENGTH = 50;
    const fullDescription = product.description || '';
    const isLongDescription = fullDescription.length > MAX_PREVIEW_LENGTH;
    
    const previewDescription = isLongDescription
        ? fullDescription.slice(0, MAX_PREVIEW_LENGTH) + '...'
        : fullDescription;

    const toggleDescription = () => {
        setIsExpanded((prev) => !prev);
    };

    return (
        <div className={`product-card ${isSold ? 'sold' : ''}`}>
            <div className="product-image">
                <img src={product.image} alt={product.title} />
                {isSold && <div className="sold-banner">SOLD</div>}
                <button
                    className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
                    onClick={() => toggleFavorite(product.id)}
                    aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    disabled={isSold}
                >
                    ♥
                </button>
            </div>
            <div className="product-info">
                <h3>{product.title}</h3>
                <p className="price">${Number(product.price).toFixed(2)}</p>
                <p className="category">{product.category}</p>
                <p className="description">{isExpanded ? fullDescription : previewDescription}</p>
                {isLongDescription && (
                    <button
                        type="button"
                        className="read-more-btn"
                        onClick={toggleDescription}
                        >
                            {isExpanded ? 'Show Less' : 'Read More'}
                        </button>
                )}
                <p className="seller">Sold by: {product.seller}</p>
                <p className="posted-date">Posted: {product.postedDate}</p>

                <div className="product-actions">
                    {!isOwner && user && !isSold && (
                        <button
                            className="add-to-cart-btn"
                            onClick={() => {
                                if(isInCart) {
                                    navigate('/cart');
                                } else {
                                    addToCart(product);
                                }
                            }}
                        >
                            {isInCart ? 'In Cart' : 'Add to Cart'}
                        </button>
                    )}
                    {isOwner && (
                        <div className="owner-action">
                            {!isSold && (
                                <Link to={`/edit-product/${product.id}`}>
                                    <button className="edit-btn">Edit</button>
                                </Link>
                            )}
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