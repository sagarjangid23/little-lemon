# Little Lemon

Restaurant website with online table booking, based on the Meta Front-End Developer Capstone brief. Built with React and React Router. Little Lemon is a fictional restaurant.

## Run it

```bash
npm install
npm start        # http://localhost:3000
npm test         # unit tests
npm run build    # production build
```

## Features

* Home page with specials, testimonials and the restaurant's story
* Table booking: times load from the course's `fetchAPI` for the chosen date, and the form is sent with `submitAPI`
* Form validation in HTML attributes and JavaScript, with a message beside each field
* Online order page with quantities and a running total
* Responsive layout, semantic HTML, Open Graph tags, keyboard support and visible focus

## Structure

* `src/pages`: one file per route
* `src/components`: reusable parts, each with its own CSS
* `src/utils/api.js`: booking API
* `src/utils/booking.js`: times reducer and form validation
* `src/data`: menu, navigation and sample testimonials

## 

