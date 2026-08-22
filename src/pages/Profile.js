import React, { useState } from 'react';
import { User, Mail, ShieldCheck, Calendar, LogOut, Edit2, Check, X, AlertCircle } from 'lucide-react';
import { signOut, updateProfile, verifyBeforeUpdateEmail } from 'firebase/auth';
import { auth } from '../firebase';

export default function Profile({ currentUser, setPage }) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  
  const [name, setName] = useState(currentUser?.displayName || "");
  const [email, setEmail] = useState(currentUser?.email || "");
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  const handleLogout = async () => {
    await signOut(auth);
    setPage('login');
  };

  // 1. Save Display Name
  const handleSaveName = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      await updateProfile(auth.currentUser, { displayName: name });
      setMessage({ text: "Name updated successfully!", type: "success" });
      setIsEditingName(false);
    } catch (err) {
      setMessage({ text: err.message, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  // 2. Update Email (Sends Verification Link)
  const handleSaveEmail = async (e) => {
    e.preventDefault();
    if (!email.trim() || email === currentUser.email) return;

    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      await verifyBeforeUpdateEmail(auth.currentUser, email);
      setMessage({ 
        text: `Verification email sent to ${email}. Please check your inbox to confirm the change.`, 
        type: "info" 
      });
      setIsEditingEmail(false);
    } catch (err) {
      if (err.code === "auth/requires-recent-login") {
        setMessage({ text: "Please logout and login again to change your email for security reasons.", type: "error" });
      } else {
        setMessage({ text: err.message, type: "error" });
      }
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser) {
    return (
      <main className="page" style={{ textAlign: 'center', padding: '60px 20px' }}>
        <h2>Please login to view your profile.</h2>
        <button className="primary-btn" onClick={() => setPage('login')} style={{ marginTop: '20px' }}>
          Go to Login
        </button>
      </main>
    );
  }

  return (
    <main className="page profile-page" style={{ maxWidth: '600px', margin: '40px auto', padding: '0 20px' }}>
      <div style={{
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '16px',
        padding: '32px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
      }}>
        {/* Profile Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
          {currentUser.photoURL ? (
            <img src={currentUser.photoURL} alt="Profile" style={{ width: '72px', height: '72px', borderRadius: '50%', objectFit: 'cover' }} />
          ) : (
            <div style={{ width: '72px', height: '72px', borderRadius: '50%', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f172a' }}>
              <User size={36} />
            </div>
          )}

          <div style={{ flex: 1 }}>
            {isEditingName ? (
              <form onSubmit={handleSaveName} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '16px', width: '100%' }}
                  autoFocus
                />
                <button type="submit" disabled={loading} style={{ background: '#16a34a', color: '#fff', border: 'none', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}>
                  <Check size={18} />
                </button>
                <button type="button" onClick={() => setIsEditingName(false)} style={{ background: '#e2e8f0', color: '#475569', border: 'none', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}>
                  <X size={18} />
                </button>
              </form>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#0f172a', margin: 0 }}>
                  {currentUser.displayName || "JK Bros Customer"}
                </h1>
                <button onClick={() => setIsEditingName(true)} style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer', padding: '4px' }}>
                  <Edit2 size={16} />
                </button>
              </div>
            )}
            
            <span style={{ fontSize: '13px', color: '#16a34a', backgroundColor: '#dcfce7', padding: '2px 8px', borderRadius: '12px', fontWeight: '500', display: 'inline-block', marginTop: '6px' }}>
              Verified User
            </span>
          </div>
        </div>

        {/* Status Message */}
        {message.text && (
          <div style={{
            padding: '10px 14px',
            borderRadius: '8px',
            marginBottom: '20px',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: message.type === 'success' ? '#dcfce7' : message.type === 'info' ? '#e0f2fe' : '#fee2e2',
            color: message.type === 'success' ? '#15803d' : message.type === 'info' ? '#0369a1' : '#b91c1c'
          }}>
            <AlertCircle size={16} />
            {message.text}
          </div>
        )}

        <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '20px 0' }} />

        {/* User Details Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          
          {/* Email Row (Editable) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#475569' }}>
            <Mail size={18} color="#64748b" />
            <div style={{ flex: 1 }}>
              <span style={{ display: 'block', fontSize: '12px', color: '#94a3b8' }}>Email Address</span>
              {isEditingEmail ? (
                <form onSubmit={handleSaveEmail} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', width: '100%' }}
                    autoFocus
                  />
                  <button type="submit" disabled={loading} style={{ background: '#16a34a', color: '#fff', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
                    <Check size={16} />
                  </button>
                  <button type="button" onClick={() => setIsEditingEmail(false)} style={{ background: '#e2e8f0', color: '#475569', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
                    <X size={16} />
                  </button>
                </form>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <strong style={{ color: '#0f172a' }}>{currentUser.email}</strong>
                  <button onClick={() => setIsEditingEmail(true)} style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer', padding: '2px' }}>
                    <Edit2 size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Account ID */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#475569' }}>
            <ShieldCheck size={18} color="#64748b" />
            <div>
              <span style={{ display: 'block', fontSize: '12px', color: '#94a3b8' }}>Account ID</span>
              <span style={{ fontFamily: 'monospace', fontSize: '13px', color: '#334155' }}>{currentUser.uid}</span>
            </div>
          </div>

          {/* Account Creation Date */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#475569' }}>
            <Calendar size={18} color="#64748b" />
            <div>
              <span style={{ display: 'block', fontSize: '12px', color: '#94a3b8' }}>Created On</span>
              <strong style={{ color: '#0f172a' }}>
                {currentUser.metadata?.creationTime ? new Date(currentUser.metadata.creationTime).toLocaleDateString() : 'N/A'}
              </strong>
            </div>
          </div>
        </div>

        {/* Sign Out Button */}
        <button 
          onClick={handleLogout}
          style={{
            marginTop: '32px',
            width: '100%',
            padding: '12px',
            borderRadius: '8px',
            border: '1px solid #fee2e2',
            backgroundColor: '#fef2f2',
            color: '#dc2626',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            cursor: 'pointer'
          }}
        >
          <LogOut size={18} />
          Sign Out of Account
        </button>
      </div>
    </main>
  );
}