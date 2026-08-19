import SectionTitle from '../components/common/SectionTitle';

export default function About() {
  return (
    <section className="section about-page">
      <div className="container narrow">

        <SectionTitle
          eyebrow="ABOUT JK BROS"
          title="A practical UAE trading brand with a customer-first mindset."
          text="JK Bros Trading is being shaped as a modern online store for customers in the United Arab Emirates. The focus is straightforward: useful products, clean presentation, clear pricing and dependable support."
        />

        <div className="about-cards">

          <div>
            <strong>01</strong>
            <h3>Quality</h3>
            <p>
              Products selected with everyday usability
              and value in mind.
            </p>
          </div>

          <div>
            <strong>02</strong>
            <h3>Clarity</h3>
            <p>
              AED pricing, simple product information
              and an easy checkout path.
            </p>
          </div>

          <div>
            <strong>03</strong>
            <h3>Service</h3>
            <p>
              Friendly customer support before and
              after the purchase.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}