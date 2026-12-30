import { Link } from 'react-router-dom';
import './pages.css';

function NotFoundPage() {
  return (
    <section className="message-page container">
      <h1>Page not found</h1>
      <p>This page doesn’t exist, or it has moved.</p>
      <Link className="button" to="/">Back to home</Link>
    </section>
  );
}

export default NotFoundPage;
