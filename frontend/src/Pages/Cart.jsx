import React from 'react';
import Checkout from '../Components/Checkout/Checkout';

const Cart = () => {
  return (
    <div>
      <h1>Cart</h1>
      {/* a list of items in the cart */}
      <Checkout />
    </div>
  );
};

export default Cart;
