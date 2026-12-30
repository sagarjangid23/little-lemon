import { Link } from 'react-router-dom';
import { MdDeliveryDining } from 'react-icons/md';
import { dishes, formatPrice } from '../../data/dishes';
import './Highlights.css';

function Highlights() {
  return (
    <section className="highlights container" id="menu" aria-labelledby="menu-title">
      <div className="highlights__header">
        <h2 id="menu-title">This week’s specials</h2>
        <Link className="button" to="/order-online">Online menu</Link>
      </div>

      <div className="highlights__grid">
        {dishes.map((dish) => (
          <article className="dish-card" key={dish.id}>
            <img src={dish.image} alt={dish.alt} width="800" height="560" loading="lazy" />
            <div className="dish-card__body">
              <div className="dish-card__heading">
                <h3>{dish.name}</h3>
                <p className="dish-card__price">{formatPrice(dish.price)}</p>
              </div>
              <p>{dish.description}</p>
              <Link
                className="dish-card__link"
                to="/order-online"
                aria-label={`Order ${dish.name} for delivery`}
              >
                Order a delivery <MdDeliveryDining aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Highlights;
