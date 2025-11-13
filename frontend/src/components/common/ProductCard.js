import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';
import '../../styles/components/ProductCard.css';

function ProductCard({ product }) {
    const { user } = useAuth();
    const { toggleFavorite, favorites, addToCart, removeProduct } = useApp();

    // Is favorite status
    const isFavorite = favorites.includes(product.id);
    // Is owner status
    const isOwner = user && (
        user.email === product.seller ||
        user.email === product.sellerEmail
    );
    // Is sold status
    const isSold = product.status === 'sold';

    const handleDelete = () => {
        if(window.confirm('Are you sure you want to delete this listing?')){
            removeProduct(product.id);
        }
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
                <p className="price">${product.price}</p>
                <p className="category">{product.category}</p>
                <p className="description">{product.description}</p>
                <p className="seller">Sold by: {product.seller}</p>
                <p className="posted-date">Posted: {product.postedDate}</p>

                <div className="product-actions">
                    {!isOwner && user && !isSold && (
                        <button
                            className="add-to-cart-btn"
                            onClick={() => addToCart(product)}
                        >
                            Add to Cart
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