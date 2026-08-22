import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { CartProvider } from './context/CartContext';

// CSS Files Import (Ye line miss hone ki waja se layout kharab hua hai)
import './index.css'; 
import './styles/global.css'; // Agar styles folder ke andar CSS hai toh isey bhi import karein

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>
);