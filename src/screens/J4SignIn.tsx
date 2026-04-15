import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const s: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: '#ffffff',
    fontFamily: "'DM Sans', sans-serif",
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 24px',
    position: 'relative',
    overflow: 'hidden',
  },
  shieldIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    background: '#f0eef9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 800,
    color: '#1a1a4e',
    letterSpacing: 1,
    margin: '0 0 8px',
    textAlign: 'center' as const,
  },
  userInfo: {
    fontSize: 13,
    color: '#636e72',
    letterSpacing: 1.5,
    margin: '0 0 48px',
    textAlign: 'center' as const,
  },
  fingerprintWrap: {
    width: 100,
    height: 100,
    borderRadius: 50,
    border: '2px solid #d0ccf0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    marginBottom: 16,
    transition: 'all 0.3s ease',
  },
  fingerprintWrapActive: {
    width: 100,
    height: 100,
    borderRadius: 50,
    border: '2px solid #6c5ce7',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    marginBottom: 16,
    background: '#f0eef9',
    transition: 'all 0.3s ease',
  },
  tapText: {
    fontSize: 16,
    fontWeight: 600,
    color: '#1a1a4e',
    margin: '0 0 4px',
    textAlign: 'center' as const,
  },
  authRequired: {
    fontSize: 13,
    color: '#6c5ce7',
    margin: '0 0 48px',
    textAlign: 'center' as const,
  },
  securedLabel: {
    fontSize: 11,
    fontWeight: 600,
    color: '#b0aec0',
    letterSpacing: 2,
    textTransform: 'uppercase' as const,
    margin: '0 0 40px',
    textAlign: 'center' as const,
  },
  switchRow: {
    textAlign: 'center' as const,
  },
  switchText: {
    fontSize: 14,
    color: '#636e72',
  },
  switchLink: {
    fontSize: 14,
    fontWeight: 600,
    color: '#6c5ce7',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'underline',
    marginLeft: 4,
  },
  decorativeOrb: {
    position: 'absolute' as const,
    bottom: -60,
    right: -60,
    width: 200,
    height: 200,
    borderRadius: 100,
    background: 'radial-gradient(circle, rgba(108,92,231,0.08) 0%, transparent 70%)',
    pointerEvents: 'none' as const,
  },
};

export function J4SignIn() {
  const navigate = useNavigate();
  const [tapped, setTapped] = useState(false);

  const handleTap = () => {
    setTapped(true);
    setTimeout(() => navigate('/j4/dashboard'), 1200);
  };

  return (
    <div style={s.page}>
      <div style={s.decorativeOrb} />

      <div style={s.shieldIcon}>
        <span className="material-symbols-outlined" style={{ fontSize: 28, color: '#1a1a4e' }}>shield</span>
      </div>

      <div style={{ marginBottom: 8 }}>
        <img src="/zonepay-logo.svg" alt="ZonePay" style={{ height: 22 }} />
      </div>
      <h1 style={s.title}>WALLET</h1>
      <p style={s.userInfo}>AMARA &bull; 0801 **** 5678</p>

      <div
        style={tapped ? s.fingerprintWrapActive : s.fingerprintWrap}
        onClick={handleTap}
      >
        <span
          className="material-symbols-outlined"
          style={{ fontSize: 48, color: tapped ? '#6c5ce7' : '#a29bfe' }}
        >
          face
        </span>
      </div>

      <p style={s.tapText}>Tap to sign in</p>
      <p style={s.authRequired}>Authentication required</p>

      <p style={s.securedLabel}>SECURED ACCESS</p>

      <div style={s.switchRow}>
        <span style={s.switchText}>Not you?</span>
        <button style={s.switchLink}>Switch account</button>
      </div>
    </div>
  );
}

export default J4SignIn;
