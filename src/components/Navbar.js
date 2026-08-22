import React, { useState, useEffect } from "react";
import { Search, User, ShoppingBag } from "lucide-react";
import { auth, PRIMARY_OWNER_EMAIL } from "../../firebase/config";
import { onAuthStateChanged } from "firebase/auth";

export default function Navbar({ page, setPage }) {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // Strict check: User LOGGED IN ho + Owner Email MATCH kare
  const isOwner = Boolean(
    currentUser &&
    currentUser.email &&
    currentUser.email.trim().toLowerCase() === (PRIMARY_OWNER_EMAIL || "jkbrostrading@gmail.com").trim().toLowerCase()
  );

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 40px",
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #f1f5f9",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Brand Logo */}
      <div
        onClick={() => setPage && setPage("home")}
        style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}
      >
        <span style={{ fontSize: "20px", fontWeight: "800", color: "#16a34a" }}>JK Bros</span>
        <span style={{ fontSize: "12px", fontWeight: "bold", color: "#64748b", textTransform: "uppercase" }}>
          Trading
        </span>
      </div>

      {/* Main Navigation (NO ARRAYS, HARDCODED CONTROL) */}
      <nav style={{ display: "flex", alignItems: "center", gap: "28px" }}>
        <button
          onClick={() => setPage && setPage("home")}
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", fontWeight: page === "home" ? "700" : "500", color: page === "home" ? "#16a34a" : "#334155" }}
        >
          Home
        </button>

        <button
          onClick={() => setPage && setPage("shop")}
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", fontWeight: page === "shop" ? "700" : "500", color: page === "shop" ? "#16a34a" : "#334155" }}
        >
          Shop
        </button>

        <button
          onClick={() => setPage && setPage("categories")}
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", fontWeight: page === "categories" ? "700" : "500", color: page === "categories" ? "#16a34a" : "#334155" }}
        >
          Categories
        </button>

        {/* 🔒 STRICT ADMIN CHECK - DOES NOT SHOW UNLESS LOGGED IN */}
        {isOwner === true && (
          <button
            onClick={() => setPage && setPage("admin")}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", fontWeight: "700", color: "#16a34a" }}
          >
            Admin
          </button>
        )}

        <button
          onClick={() => setPage && setPage("about")}
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", fontWeight: page === "about" ? "700" : "500", color: page === "about" ? "#16a34a" : "#334155" }}
        >
          About
        </button>

        <button
          onClick={() => setPage && setPage("contact")}
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", fontWeight: page === "contact" ? "700" : "500", color: page === "contact" ? "#16a34a" : "#334155" }}
        >
          Contact
        </button>
      </nav>

      {/* User Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <button style={{ background: "#f8fafc", border: "none", padding: "8px", borderRadius: "50%", cursor: "pointer" }}>
          <Search size={18} color="#64748b" />
        </button>

        <button
          onClick={() => setPage && setPage(currentUser ? "profile" : "login")}
          style={{ background: "#f8fafc", border: "none", padding: "8px", borderRadius: "50%", cursor: "pointer" }}
        >
          <User size={18} color={currentUser ? "#16a34a" : "#64748b"} />
        </button>

        <button
          onClick={() => setPage && setPage("cart")}
          style={{ backgroundColor: "#064e3b", color: "#ffffff", border: "none", padding: "8px 16px", borderRadius: "20px", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: "600" }}
        >
          <ShoppingBag size={16} /> Cart
        </button>
      </div>
    </header>
  );
}