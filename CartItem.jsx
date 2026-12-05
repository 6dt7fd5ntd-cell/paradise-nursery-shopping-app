import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);

  const parsePrice = (cost) => Number(String(cost).replace(/[^0-9.]/g, '')) || 0;

  const calculateTotalAmount = () => {
    return cart.reduce((total, item) => total + parsePrice(item.cost) * item.quantity, 0);
  };

  const calculateTotalCost = (item) => {
    return parsePrice(item.cost) * item.quantity;
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckoutShopping = () => {
    alert('Coming Soon');
  };

  return (
    <div className="cart-container">
      <h2>Total Cart Amount: ${calculateTotalAmount()}</h2>
      <div>
        {cart.map((item) => (
          <div key={item.name} className="cart-item">
            <img src={item.image} alt={item.name} />
            <div>
              <h3>{item.name}</h3>
              <p>Unit Price: {item.cost}</p>
              <p>Total: ${calculateTotalCost(item)}</p>
              <button type="button" onClick={() => handleDecrement(item)}>-</button>
              <span>{item.quantity}</span>
              <button type="button" onClick={() => handleIncrement(item)}>+</button>
              <button type="button" onClick={() => handleRemove(item)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      <div>
        <button type="button" onClick={onContinueShopping}>Continue Shopping</button>
        <button type="button" onClick={handleCheckoutShopping}>Checkout</button>
      </div>
    </div>
  );
}

export default CartItem;
