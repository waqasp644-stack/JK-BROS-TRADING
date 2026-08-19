import {
  Headphones,
  ShieldCheck,
  Truck,
  Wallet,
} from 'lucide-react';

import SectionTitle from '../common/SectionTitle';

export default function WhyUs() {
  const data = [
    [
      ShieldCheck,
      'Quality Focus',
      'We select practical products with everyday value in mind.',
    ],
    [
      Truck,
      'UAE Friendly Delivery',
      'Built around straightforward delivery across the Emirates.',
    ],
    [
      Wallet,
      'Clear AED Pricing',
      'Simple pricing in AED with no confusing currency conversion.',
    ],
    [
      Headphones,
      'Customer Support',
      'Friendly support for questions before and after purchase.',
    ],
  ];

  return (
    <section className="section why">
      <div className="container">

        <SectionTitle
          eyebrow="WHY JK BROS"
          title="A store built around trust."
          text="We are keeping the experience simple: useful products, clear pricing and dependable service."
        />

        <div className="why-grid">
          {data.map(([I, t, p]) => (
            <div
              className="why-card"
              key={t}
            >
              <div className="why-icon">
                <I size={22} />
              </div>

              <div>
                <h3>{t}</h3>
                <p>{p}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}