import React from 'react';
import { useApp } from '../../contexts/AppContext';
import ProductCard from '../common/ProductCard';
import '../../styles/components/UserPages.css';

function Favorites() {
    const { products, favorites } = useApp();
    const favoriteProducts = products.filter(p => favorites.includes(p.id));

    return (
        <div className="user-page">
            <h2>Your Favorites</h2>
            {favoriteProducts.length === 0 ? (
                <div className="empty-state">
                    <h3>You haven't added any favorites yet</h3>
                    <p>Browse products and click the heart icon to add the product to your favorites</p>
                </div>
            ) : (
                <div className="products-grid">
                    {favoriteProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Favorites;