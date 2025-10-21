import React from 'react';
import { useApp } from '../../contexts/AppContext';
import ProductCard from '../common/ProductCard';
import '../../styles/components/ProductList.css';

function ProductList() {
    const {filteredProducts } = useApp();

    return(
        <div className="product-list">
            {filteredProducts.length === 0 ? (
                <div className="no-products">
                    <h3>No products found</h3>
                    <p>Try adjusting search or filters</p>
                </div>
            ) : (
                <div className="products-grid">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default ProductList;