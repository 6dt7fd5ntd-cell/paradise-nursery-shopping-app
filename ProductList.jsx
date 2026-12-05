import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: 'https://via.placeholder.com/150', cost: '$15' },
      { name: 'Spider Plant', image: 'https://via.placeholder.com/150', cost: '$12' },
      { name: 'Peace Lily', image: 'https://via.placeholder.com/150', cost: '$18' },
      { name: 'Boston Fern', image: 'https://via.placeholder.com/150', cost: '$14' },
      { name: 'Rubber Plant', image: 'https://via.placeholder.com/150', cost: '$22' },
      { name: 'Aloe Vera', image: 'https://via.placeholder.com/150', cost: '$10' },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { name: 'Lavender', image: 'https://via.placeholder.com/150', cost: '$16' },
      { name: 'Jasmine', image: 'https://via.placeholder.com/150', cost: '$19' },
      { name: 'Rosemary', image: 'https://via.placeholder.com/150', cost: '$11' },
      { name: 'Mint', image: 'https://via.placeholder.com/150', cost: '$9' },
      { name: 'Lemongrass', image: 'https://via.placeholder.com/150', cost: '$13' },
      { name: 'Gardenia', image: 'https://via.placeholder.com/150', cost: '$21' },
    ],
  },
  {
    category: 'Low Light Plants',
    plants: [
      { name: 'ZZ Plant', image: 'https://via.placeholder.com/150', cost: '$20' },
      { name: 'Pothos', image: 'https://via.placeholder.com/150', cost: '$12' },
      { name: 'Cast Iron Plant', image: 'https://via.placeholder.com/150', cost: '$24' },
      { name: 'Chinese Evergreen', image: 'https://via.placeholder.com/150', cost: '$17' },
      { name: 'Philodendron', image: 'https://via.placeholder.com/150', cost: '$15' },
      { name: 'Dracaena', image: 'https://via.placeholder.com/150', cost: '$19' },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }));
  };

  return (
    <div>
      <nav className="navbar">
        <a href="#home" onClick={(e) => { e.preventDefault(); setShowCart(false); }}>Home</a>
        <a href="#plants" onClick={(e) => { e.preventDefault(); setShowCart(false); }}>Plants</a>
        <a href="#cart" onClick={(e) => { e.preventDefault(); setShowCart(true); }}>
          Cart ({totalQuantity})
        </a>
      </nav>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((categoryObj) => (
            <div key={categoryObj.category}>
              <h2>{categoryObj.category}</h2>
              <div className="plants-list">
                {categoryObj.plants.map((plant) => {
                  const isAdded = Boolean(addedToCart[plant.name]);
                  return (
                    <div key={plant.name} className="plant-card">
                      <img src={plant.image} alt={plant.name} />
                      <h3>{plant.name}</h3>
                      <p>{plant.cost}</p>
                      <button
                        type="button"
                        disabled={isAdded}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {isAdded ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;
