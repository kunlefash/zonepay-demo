import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const s: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: '#f7f8fc',
    fontFamily: "'DM Sans', sans-serif",
    display: 'flex',
    flexDirection: 'column',
  },
  headerBar: {
    background: '#6c5ce7',
    padding: '14px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  zpCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    background: 'rgba(255,255,255,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 13,
    fontWeight: 700,
    color: '#ffffff',
  },
  headerText: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: 500,
  },
  infoBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#ffffff',
    padding: 0,
    display: 'flex',
    alignItems: 'center',
  },
  body: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    padding: '48px 24px 24px',
  },
  heading: {
    fontSize: 28,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: '0 0 8px',
  },
  subtitle: {
    fontSize: 15,
    color: '#636e72',
    margin: '0 0 32px',
    lineHeight: '1.4',
  },
  inputRow: {
    display: 'flex',
    alignItems: 'center',
    background: '#ffffff',
    borderRadius: 12,
    border: '1px solid #e8e9ed',
    padding: '0 16px',
    height: 52,
    gap: 10,
    marginBottom: 24,
  },
  flagPrefix: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    fontSize: 14,
    fontWeight: 600,
    color: '#2d3436',
    flexShrink: 0,
  },
  phoneInput: {
    flex: 1,
    border: 'none',
    outline: 'none',
    fontSize: 16,
    color: '#2d3436',
    fontFamily: "'DM Sans', sans-serif",
    background: 'transparent',
  },
  continueBtn: {
    padding: 16,
    borderRadius: 12,
    background: '#6c5ce7',
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
    width: '100%',
    textAlign: 'center' as const,
  },
  helperRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 16,
  },
  helperText: {
    fontSize: 12,
    color: '#636e72',
  },
  decorativeArea: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px 20px',
    gap: 12,
    opacity: 0.3,
  },
  fadedCard: {
    width: 100,
    height: 64,
    borderRadius: 12,
    background: '#d0ccf0',
  },
  bottomLink: {
    textAlign: 'center' as const,
    paddingBottom: 32,
  },
  createLink: {
    fontSize: 14,
    color: '#6c5ce7',
    fontWeight: 600,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'none',
  },
};

export function J2PhoneEntry() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const prefix = pathname.startsWith('/j3') ? '/j3' : '/j2';
  const nextPage = prefix === '/j3' ? '/j3/link-bank' : '/j2/biometric';
  const [phone, setPhone] = useState('');

  return (
    <div style={s.page}>
      <div style={s.headerBar}>
        <div style={s.headerLeft}>
          <div style={s.zpCircle}>ZP</div>
          <span style={s.headerText}>Metro Supermarket &bull; {'\u20A6'}8,200</span>
        </div>
        <button style={s.infoBtn}>
          <span className="material-symbols-outlined" style={{ fontSize: 20 }}>info</span>
        </button>
      </div>

      <div style={s.body}>
        <h1 style={s.heading}>Welcome Back</h1>
        <p style={s.subtitle}>Enter your phone number to continue</p>

        <div style={s.inputRow}>
          <div style={s.flagPrefix}>
            <span style={{ fontSize: 18 }}>{'\uD83C\uDDF3\uD83C\uDDEC'}</span>
            <span>+234</span>
          </div>
          <input
            style={s.phoneInput}
            type="tel"
            placeholder="08012345678"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <button style={s.continueBtn} onClick={() => navigate(nextPage)}>
          Continue
        </button>

        <div style={s.helperRow}>
          <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72' }}>lock</span>
          <span style={s.helperText}>You'll verify with your biometric</span>
        </div>
      </div>

      <div style={s.decorativeArea}>
        <div style={s.fadedCard} />
        <div style={{ ...s.fadedCard, opacity: 0.6 }} />
      </div>

      <div style={s.bottomLink}>
        <button style={s.createLink}>Create a new wallet</button>
      </div>
    </div>
  );
}

export default J2PhoneEntry;
