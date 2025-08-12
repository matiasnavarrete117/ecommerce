import React, { useState } from 'react';
import { initMercadoPago, Payment } from '@mercadopago/sdk-react';

const Checkout = () => {
  const [preferenceId, setPreferenceId] = useState(null);

  initMercadoPago(process.env.REACT_APP_MERCADOPAGO_PUBLIC_KEY);

  const createPreference = async () => {
    try {
      const response = await fetch('http://localhost:3001/create_preference', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          description: 'Your product description',
          price: 100,
          quantity: 1,
        }),
      });
      const { id } = await response.json();
      setPreferenceId(id);
    } catch (error) {
      console.error(error);
    }
  };

  const renderCheckoutButton = () => {
    if (!preferenceId) {
      return (
        <button onClick={createPreference}>
          Create Preference
        </button>
      );
    } else {
      return (
        <Payment
            initialization={{ preferenceId: preferenceId }}
            customization={{
                paymentMethods: {
                    creditCard: "all",
                    debitCard: "all",
                },
            }}
        />
      );
    }
  };

  return (
    <div>
      <h2>Checkout</h2>
      {renderCheckoutButton()}
    </div>
  );
};

export default Checkout;
