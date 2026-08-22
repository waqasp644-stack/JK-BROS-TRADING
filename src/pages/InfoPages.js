import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup 
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

export function About() {
  return (
    <main className='page info-page'>
      <span className='kicker'>ABOUT JK BROS TRADING</span>
      <h1>Quality products. Better shopping.</h1>
      <p className='lead'>We are building a modern online store focused on practical products, clear service and a professional shopping experience for customers in the UAE.</p>
    </main>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <main className='page contact-page'>
      <div>
        <span className='kicker'>CONTACT US</span>
        <h1>We're here to help.</h1>
        <div className='contact-details'>
          <span><Mail /> jkbrostrading@gmail.com</span>
          <span><Phone /> +971 50 000 0000</span>
          <span><MapPin /> United Arab Emirates</span>
        </div>
      </div>
      <form className='contact-form' onSubmit={e => { e.preventDefault(); setSent(true); }}>
        <input required placeholder='Your name' />
        <input required type='email' placeholder='Email address' />
        <textarea required placeholder='How can we help?' />
        <button className='primary-btn wide' type='submit'><Send size={17} /> Send message</button>
        {sent && <p className='success-note'>Thanks! Your message has been received.</p>}
      </form>
    </main>
  );
}

export function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setPage('home');
    } catch (err) {
      setError("Invalid credentials or user error.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await signInWithPopup(auth, googleProvider);
      if (res.user) {
        setPage('home');
      }
    } catch (err) {
      console.error("Auth Error:", err);
      if (err.code !== "auth/popup-closed-by-user") {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className='auth-page'>
      <form onSubmit={handleEmailLogin}>
        <span className='kicker'>WELCOME BACK</span>
        <h1>Sign in to JK Bros.</h1>
        
        {error && <p style={{ color: '#dc2626', fontSize: '14px', marginBottom: '10px' }}>{error}</p>}

        <input 
          type='email' 
          placeholder='Email address' 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required 
        />
        <input 
          type='password' 
          placeholder='Password' 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required 
        />
        
        <button className='primary-btn wide' disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>

        <div style={{ display: "flex", alignItems: "center", margin: "15px 0" }}>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#cbd5e1" }}></div>
          <span style={{ padding: "0 10px", color: "#64748b", fontSize: "12px" }}>OR</span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#cbd5e1" }}></div>
        </div>

        <button 
          type="button" 
          onClick={handleGoogleLogin} 
          className="primary-btn wide"
          disabled={loading}
          style={{ backgroundColor: "#ffffff", color: "#0f172a", border: "1px solid #cbd5e1", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
          </svg>
          Sign in with Google
        </button>

        <p style={{ marginTop: '15px' }}>
          New here? <button type='button' className='inline-btn' onClick={() => setPage('signup')}>Create an account</button>
        </p>
      </form>
    </main>
  );
}

export function Signup({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setPage('home');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className='auth-page'>
      <form onSubmit={handleSignup}>
        <span className='kicker'>JOIN JK BROS</span>
        <h1>Create your account.</h1>
        {error && <p style={{ color: '#dc2626', fontSize: '14px', marginBottom: '10px' }}>{error}</p>}
        <input placeholder='Full name' required />
        <input type='email' placeholder='Email address' value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type='password' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className='primary-btn wide' disabled={loading}>{loading ? "Creating..." : "Create account"}</button>
        <p>Already registered? <button type='button' className='inline-btn' onClick={() => setPage('login')}>Sign in</button></p>
      </form>
    </main>
  );
}