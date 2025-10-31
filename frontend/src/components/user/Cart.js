import React from 'react';
import { useApp } from '../../contexts/AppContext';
import '../../styles/components/UserPages.css';

function Cart() {
    const { cart, removeFromCart, checkout } = useApp();
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return(
        <div className="user-page">
            <h2>Your Cart</h2>
            {cart.length === 0 ? (
                <div className="empty-state">
                    <h3>Your cart is empty</h3>
                    <p>Products added to your cart will show here</p>
                </div>
            ) : (
                <>
                    <div className="cart-items">
                        {cart.map((item) => (
                            <div key={item.cartItemId} className="cart-item">
                                <img src={item.image} alt={item.title} />
                                <div className="cart-item-info">
                                    <h3>{item.title}</h3>
                                    <p className="price">${item.price}</p>
                                    <p className="category">{item.category}</p>
                                    <p className="seller">Sold by: {item.seller}</p>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.cartItemId)}
                                    className="remove-from-cart-btn"
                                    aria-label="Remove from cart"
                                >
                                    ×
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="cart-total">
                        <h3>Total: ${total.toFixed(2)}</h3>
                        <button onClick={checkout} className="checkout=btn">Checkout</button>
                    </div>
                </>
            )}
        </div>
    );
}

export default Cart;