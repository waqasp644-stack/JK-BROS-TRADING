import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Services from '../sections/Services';
import Products from '../sections/Products';
import WhyUs from '../sections/WhyUs';
import Process from '../sections/Process';
import CTA from '../sections/CTA';
import Contact from '../sections/Contact';

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section className="trust">
          <div>
            <b>Quality First</b>
            <span>Committed to maintaining high standards.</span>
          </div>

          <div>
            <b>Reliable Service</b>
            <span>Focused on dependable relationships.</span>
          </div>

          <div>
            <b>Customer Focused</b>
            <span>We prioritize long-term satisfaction.</span>
          </div>

          <div>
            <b>Growth Mindset</b>
            <span>Always looking for better opportunities.</span>
          </div>
        </section>

        <About />
        <Services />
        <Products />
        <WhyUs />
        <Process />
        <CTA />
        <Contact />
      </main>

      <Footer />
    </>
  );
}