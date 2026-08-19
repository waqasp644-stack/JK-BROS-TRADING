import {
  ArrowRight,
  CheckCircle2,
  Truck,
} from 'lucide-react';

import Button from '../common/Button';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">

        <div className="hero-copy">

          <span className="eyebrow">
            🇦🇪 UAE TRADING & ONLINE SHOPPING
          </span>

          <h1>
            Good products.
            <br />
            <em>Better service.</em>
          </h1>

          <p>
            Discover practical, quality products with a
            clean shopping experience designed for
            customers across the UAE.
          </p>

          <div className="hero-actions">

            <Button to="/shop">
              Shop Now
              <ArrowRight size={17} />
            </Button>

            <Button
              to="/about"
              variant="secondary"
            >
              About JK Bros
            </Button>

          </div>

          <div className="hero-trust">

            <span>
              <CheckCircle2 size={17} />
              Quality focused
            </span>

            <span>
              <Truck size={17} />
              UAE delivery
            </span>

          </div>

        </div>

        <div className="hero-card">

          <div className="hero-card-inner">

            <span className="hero-round">
              JK
            </span>

            <div>
              <small>
                Trusted UAE Store
              </small>

              <h3>
                Simple shopping, reliable service.
              </h3>
            </div>

          </div>

          <div className="floating-card one">
            د.إ <strong>250+</strong>
            <small>
              Free delivery threshold
            </small>
          </div>

          <div className="floating-card two">
            <span>★★★★★</span>
            <strong>
              4.8/5 customer rating
            </strong>
          </div>

        </div>

      </div>
    </section>
  );
}