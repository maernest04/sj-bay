import React from 'react';
import { useApp } from '../../context/AppContext';
import '../../styles/components/SearchBar.css';

function SearchBar() {
    const { searchTerm, setSearchTerm } = useApp();

    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search products..."
                value={searchTerm} // Bind input value to searchTerm from context
                onChange={(e) => setSearchTerm(e.target.value)} // Update search term on input change
                className="search-input" // CSS class for styling
            />
        </div>
    );
}

export default SearchBar;