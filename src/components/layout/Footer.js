import { Link } from 'react-router-dom';
import {
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        <div>
          <Link
            className="brand footer-brand"
            to="/"
          >
            <span className="brand-mark">
              JK
            </span>

            <span>
              <strong>JK Bros</strong>
              <small>Trading · UAE</small>
            </span>
          </Link>

          <p>
            Reliable trading and online shopping for
            customers across the United Arab Emirates.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>

          <Link to="/shop">
            Shop
          </Link>

          <Link to="/about">
            About
          </Link>

          <Link to="/contact">
            Contact
          </Link>
        </div>

        <div>
          <h4>Customer Care</h4>

          <span>
            Easy checkout
          </span>

          <span>
            UAE delivery
          </span>

          <span>
            Order support
          </span>
        </div>

        <div>
          <h4>Contact</h4>

          <span>
            <MapPin size={15} />
            Dubai, UAE
          </span>

          <a href="tel:+971500000000">
            <Phone size={15} />
            +971 50 000 0000
          </a>

          <a href="mailto:hello@jkbros.ae">
            <Mail size={15} />
            hello@jkbros.ae
          </a>

          <span>
            <Instagram size={15} />
            @jkbros.ae
          </span>
        </div>

      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} JK Bros Trading.
          All rights reserved.
        </span>

        <span>
          Made for UAE customers
        </span>
      </div>
    </footer>
  );
}