import { useState } from 'react';
import { dishes, formatPrice } from '../data/dishes';
import './pages.css';

function OrderOnlinePage() {
  // { 'greek-salad': 2, ... }
  const [quantities, setQuantities] = useState({});
  const [isOrdered, setIsOrdered] = useState(false);

  const total = dishes.reduce((sum, dish) => sum + dish.price * (quantities[dish.id] || 0), 0);

  const changeQuantity = (id, change) => {
    setIsOrdered(false);
    setQuantities({ ...quantities, [id]: Math.max(0, (quantities[id] || 0) + change) });
  };

  const placeOrder = () => {
    setQuantities({});
    setIsOrdered(true);
  };

  return (
    <>
      <div className="page-banner">
        <div className="container">
          <h1>Order online</h1>
          <p>Choose your dishes and we’ll bring them to your door.</p>
        </div>
      </div>
      <div className="order-page container">
        <ul className="order-list">
          {dishes.map((dish) => {
            const quantity = quantities[dish.id] || 0;
            return (
              <li key={dish.id}>
                <img src={dish.image} alt="" width="800" height="560" />
                <div className="order-list__text">
                  <h2>{dish.name}</h2>
                  <p>{dish.description}</p>
                  <p className="order-list__price">{formatPrice(dish.price)}</p>
                </div>
                <div className="stepper">
                  <button type="button" aria-label={`Remove one ${dish.name}`} disabled={quantity === 0} onClick={() => changeQuantity(dish.id, -1)}>−</button>
                  <span aria-label={`${quantity} in order`} role="status">{quantity}</span>
                  <button type="button" aria-label={`Add one ${dish.name}`} onClick={() => changeQuantity(dish.id, 1)}>+</button>
                </div>
              </li>
            );
          })}
        </ul>
        <section className="order-summary" aria-label="Your order">
          <p>Total <strong>{formatPrice(total)}</strong></p>
          <button className="button" type="button" disabled={total === 0} onClick={placeOrder}>Place order</button>
          <p role="status" className="order-summary__status">{isOrdered && 'Order received. Thank you!'}</p>
        </section>
      </div>
    </>
  );
}

export default OrderOnlinePage;
