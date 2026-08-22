import React, { useState, useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import ProductDetails from "./pages/ProductDetails";
import { About, Contact, Login, Signup } from "./pages/InfoPages";
import { products as initialProducts, categories } from "./data/products";
import { auth, db, PRIMARY_OWNER_EMAIL } from "./firebase/config"; // 🟢 Ensure 'db' is imported
import { onAuthStateChanged } from "firebase/auth";
import { collection, onSnapshot } from "firebase/firestore"; // 🟢 Firestore import

export default function App() {
  const [page, setPage] = useState("home");
  const [currentUser, setCurrentUser] = useState(null);
  
  const [products, setProducts] = useState(initialProducts || []);
  const [orders, setOrders] = useState([]); // 🟢 Firebase Realtime Orders State
  const [selectedProduct, setSelectedProduct] = useState(null);

  // 1. Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // 2. 🟢 REAL-TIME FIREBASE ORDERS FETCH (Firebase me new order aate hi yahan live show hoga)
  useEffect(() => {
    if (!db) return;
    const unsubscribeOrders = onSnapshot(collection(db, "orders"), (snapshot) => {
      const ordersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setOrders(ordersData);
    }, (error) => {
      console.log("Firebase Orders Fetch Error:", error);
    });

    return () => unsubscribeOrders();
  }, []);

  const isOwner = Boolean(
    currentUser &&
    currentUser.email &&
    currentUser.email.trim().toLowerCase() === PRIMARY_OWNER_EMAIL?.trim().toLowerCase()
  );

  return (
    <div className="app-container">
      <Navbar page={page} setPage={setPage} isOwner={isOwner} currentUser={currentUser} />

      <main>
        {page === "home" && <Home products={products} setPage={setPage} setSelected={setSelectedProduct} />}
        {page === "shop" && <Shop products={products} setPage={setPage} setSelected={setSelectedProduct} />}
        {page === "details" && <ProductDetails product={selectedProduct} setPage={setPage} />}

        {page === "categories" && (
          <div style={{ padding: "40px", maxWidth: "1200px", margin: "0 auto" }}>
            <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "20px" }}>Categories</h1>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "20px" }}>
              {categories && categories.map((c) => (
                <div key={c.name || c} onClick={() => setPage("shop")} style={{ cursor: "pointer", border: "1px solid #e2e8f0", padding: "24px", borderRadius: "12px", textAlign: "center", background: "#fff" }}>
                  <h3 style={{ fontSize: "18px", fontWeight: "600" }}>{c.name || c}</h3>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {page === "about" && <About />}
        {page === "contact" && <Contact />}

        {page === "admin" && (
          currentUser && currentUser.email?.toLowerCase() === "jkbrostrading@gmail.com" ? (
            <Admin 
              setPage={setPage} 
              products={products} 
              setProducts={setProducts} 
              orders={orders} 
              setOrders={setOrders} 
            />
          ) : (
            <Login setPage={setPage} />
          )
        )}

        {page === "login" && <Login setPage={setPage} />}
        {page === "signup" && <Signup setPage={setPage} />}
        {page === "profile" && <Profile currentUser={currentUser} setPage={setPage} />}
        {page === "cart" && <Cart setPage={setPage} orders={orders} setOrders={setOrders} />}
      </main>

      <Footer setPage={setPage} />
    </div>
  );
}