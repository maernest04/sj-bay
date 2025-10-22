import React from 'react';
import ProductFilters from '../components/products/ProductFilters';
import ProductList from '../components/products/ProductList';
import '../styles/pages/Home.css';

function Home() {
    return (
        <div className="home-page">
            <div className="page-header">
                <h2>Browse Products</h2>
                <p>Find great deals from fellow SJSU students!</p>
            </div>
            <ProductFilters />
            <ProductList />
        </div>
    );
}

export default Home;