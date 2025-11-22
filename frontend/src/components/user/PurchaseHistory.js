import React, {useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { productsAPI } from '../../services/api';
import '../../styles/components/PurchaseHistory.css';

function PurchaseHistory() {
    const { user } = useAuth();
    const [purchaseHistory, setPurchaseHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch actual purchase history from database
    useEffect(() => {
        const fetchPurchaseHistory = async () => {
            if (!user) {
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError('');
                // Try fetching by user ID first, then by email as a fallback
                let purchases = [];
                try {
                    purchases = await productsAPI.getPurchaseHistory(user.uid);
                } catch (idError) {
                    console.log('Could not get purchase history by user ID, trying fallback by email...');
                    purchases = await productsAPI.getPurchaseHistoryByEmail(user.email);
                }
                setPurchaseHistory(purchases);
            } catch (err) {
                console.error('Error fetching purchase history:', err);
                setError('Failed to load purchase history.');
            } finally {
                setLoading(false);
            }
        };

        fetchPurchaseHistory();
    }, [user]);

    // Formatting date for display
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="purchase-history">
                <h2>Purchase History</h2>
                <div className="loading">Loading your purchases...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="purchase-history">
                <h2>Purchase History</h2>
                <div className="error-message">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="purchase-history">
            <h2>Purchase History</h2>
            {purchaseHistory.length === 0 ? (
                <div className="no-purchases">
                    <p>You have not made any purchases yet.</p>
                    <p className="hint">
                        Your purchase history will appear here after you complete a checkout.
                    </p>
                </div>
            ): (
                <div className="purchases-list">
                    {purchaseHistory.map(purchase => (
                        <div key={purchase.id} className="purchase-item">
                            <div className="purchase-image">
                                <img src={purchase.productImage} alt={purchase.productTitle} />
                            </div>
                            <div className="purchase-info">
                                <h4>{purchase.productTitle}</h4>
                                <p><strong>Seller:</strong> {purchase.sellerName || purchase.sellerEmail}</p>
                                <p><strong>Price:</strong> ${purchase.productPrice}</p>
                                <p><strong>Category:</strong> {purchase.productCategory}</p>
                                <p><strong>Purchase Date:</strong> {formatDate(purchase.purchaseDate)}</p>
                                {/* <p><strong>Quantity:</strong> {purchase.quantity}</p> */}
                            </div>
                            <span className={`status ${purchase.status.toLowerCase()}`}>
                                {purchase.status}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default PurchaseHistory;