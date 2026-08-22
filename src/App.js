import React, { useState, useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import { About, Contact, Login, Signup } from "./pages/InfoPages";
import { categories } from "./data/products";
import { auth, PRIMARY_OWNER_EMAIL } from "./firebase/config";
import { onAuthStateChanged } from "firebase/auth";

export default function App() {
  const [page, setPage] = useState("home");
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // Strict Security Check: Login HO + Email EXACT match ho
  const isOwner = Boolean(
    currentUser &&
    currentUser.email &&
    currentUser.email.trim().toLowerCase() === PRIMARY_OWNER_EMAIL?.trim().toLowerCase()
  );

  return (
    <div className="app-container">
      {/* Props Passed Strictly */}
      <Navbar page={page} setPage={setPage} isOwner={isOwner} currentUser={currentUser} />

      <main>
        {page === "home" && <Home setPage={setPage} />}
        {page === "shop" && <Shop setPage={setPage} />}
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

        {/* Secure Admin Page Route */}
{page === "admin" && (
  currentUser && currentUser.email?.toLowerCase() === "jkbrostrading@gmail.com" ? (
    <Admin setPage={setPage} />
  ) : (
    <Login setPage={setPage} />
  )
)}

        {page === "login" && <Login setPage={setPage} />}
        {page === "signup" && <Signup setPage={setPage} />}
        {page === "profile" && <Profile currentUser={currentUser} setPage={setPage} />}
        {page === "cart" && <Cart setPage={setPage} />}
      </main>

      <Footer setPage={setPage} />
    </div>
  );
}