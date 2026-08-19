# JK Bros Trading — UAE React JS

A clean, light-theme UAE e-commerce front end built with React JS (Create React App) and designed for future Firebase integration.

## Run

```bash
npm install
npm start
```

Runs on `http://localhost:3000`.

## Structure

```text
src/
├── assets/             # Images and local assets
├── components/
│   ├── common/         # Reusable UI components
│   ├── layout/         # Navbar, Footer, MainLayout
│   ├── products/       # Product cards and product UI
│   ├── home/           # Home page sections
│   ├── cart/           # Cart-specific components
│   └── checkout/       # Checkout-specific components
├── context/            # Global React state (cart)
├── data/               # Temporary/sample product data
├── firebase/           # Firebase app configuration
├── hooks/              # Reusable React hooks
├── pages/              # Route-level pages
├── services/           # Firebase/API services
├── styles/             # Global CSS
└── utils/              # Helpers such as AED formatting
```

## Firebase

Copy `.env.example` to `.env` and add your Firebase web app credentials. Firestore collections expected by the app:

- `products`
- `orders`
- `messages`

When Firebase is not configured yet, the app falls back to sample products and stores a local order reference, so the front end can still be tested.
