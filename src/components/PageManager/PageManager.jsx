import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/': 'Little Lemon | Mediterranean restaurant in Chicago',
  '/reservations': 'Reserve a table | Little Lemon',
  '/booking-confirmed': 'Booking confirmed | Little Lemon',
  '/order-online': 'Order online | Little Lemon',
};

// On every route change: update the tab title, then scroll to the
// #section in the URL, or to the top of the page when there is none.
function PageManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    document.title = pageTitles[pathname] || 'Page not found | Little Lemon';

    const section = hash && document.getElementById(hash.slice(1));
    if (section) {
      section.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);

  return null;
}

export default PageManager;
