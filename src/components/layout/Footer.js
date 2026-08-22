import React from 'react';
import { MapPin, Mail, Phone, Instagram, Facebook, ArrowUpRight } from 'lucide-react';

export default function Footer({ setPage }) {
  return (
    <footer>
      <div className='footer-main'>
        {/* Brand Information */}
        <div>
          <button className='brand light' onClick={() => setPage('home')}>
            JK <span>Bros</span>
            <small>TRADING</small>
          </button>
          <p>
            Your trusted destination for quality products and a smooth shopping experience across the UAE.
          </p>
          <div className='socials'>
            <button aria-label='Instagram'>
              <Instagram />
            </button>
            <button aria-label='Facebook'>
              <Facebook />
            </button>
          </div>
        </div>

        {/* Shop Quick Links */}
        <div>
          <h4>Shop</h4>
          <button onClick={() => setPage('shop')}>All Products</button>
          <button onClick={() => setPage('categories')}>Categories</button>
          <button onClick={() => setPage('cart')}>Shopping Cart</button>
        </div>

        {/* Support Links */}
        <div>
          <h4>Support</h4>
          <button onClick={() => setPage('contact')}>Contact Us</button>
          <button>Delivery Information</button>
          <button>Returns & Refunds</button>
        </div>

        {/* UAE Contact Info */}
        <div>
          <h4>UAE Contact</h4>
          <p className='contact-line'>
            <MapPin /> United Arab Emirates
          </p>
          <p className='contact-line'>
            <Mail /> jkbrostrading@gmail.com
          </p>
          <p className='contact-line'>
            <Phone /> +971 50 000 0000
          </p>
          <button className='footer-cta' onClick={() => setPage('contact')}>
            Get in touch <ArrowUpRight size={17} />
          </button>
        </div>
      </div>

      {/* Footer Bottom Line */}
      <div className='footer-bottom'>
        © 2026 JK Bros Trading. All rights reserved. <span>Built for the UAE market</span>
      </div>
    </footer>
  );
}