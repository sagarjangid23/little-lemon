import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import PageManager from './components/PageManager/PageManager';
import HomePage from './pages/HomePage';
import BookingPage from './pages/BookingPage';
import ConfirmedBookingPage from './pages/ConfirmedBookingPage';
import OrderOnlinePage from './pages/OrderOnlinePage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <PageManager />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/reservations" element={<BookingPage />} />
          <Route path="/booking-confirmed" element={<ConfirmedBookingPage />} />
          <Route path="/order-online" element={<OrderOnlinePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
