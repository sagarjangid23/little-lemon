import greekSalad from '../assets/greek-salad.jpg';
import bruschetta from '../assets/bruschetta.jpg';
import lemonDessert from '../assets/lemon-dessert.jpg';

export const dishes = [
  {
    id: 'greek-salad',
    name: 'Greek salad',
    price: 12.99,
    description:
      'Crisp lettuce, peppers and olives with our Chicago-style feta, finished with garlic and rosemary croutons.',
    image: greekSalad,
    alt: 'Greek salad with tomato, red onion, olives and feta',
  },
  {
    id: 'bruschetta',
    name: 'Bruschetta',
    price: 5.99,
    description:
      'Grilled bread rubbed with garlic, seasoned with salt and olive oil, and topped to order.',
    image: bruschetta,
    alt: 'Slices of grilled bruschetta with toppings',
  },
  {
    id: 'lemon-dessert',
    name: 'Lemon dessert',
    price: 5.0,
    description:
      'Straight from grandma’s recipe book: light layers of sponge and lemon cream.',
    image: lemonDessert,
    alt: 'A slice of layered lemon cake beside fresh lemons',
  },
];

export const formatPrice = (amount) => `$${amount.toFixed(2)}`;
