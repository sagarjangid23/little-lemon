import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import { testimonials } from '../../data/testimonials';
import './Testimonials.css';

const stars = [1, 2, 3, 4, 5];

function Testimonials() {
  return (
    <section className="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <h2 id="testimonials-title">What our guests say</h2>
        <div className="testimonials__grid">
          {testimonials.map(({ name, rating, text }) => (
            <figure className="testimonial" key={name}>
              <div role="img" aria-label={`Rated ${rating} out of 5`} className="testimonial__stars">
                {stars.map((star) =>
                  star <= rating ? <AiFillStar key={star} /> : <AiOutlineStar key={star} />
                )}
              </div>
              <blockquote>{text}</blockquote>
              <figcaption>
                <span className="testimonial__initial" aria-hidden="true">{name[0]}</span>
                {name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
