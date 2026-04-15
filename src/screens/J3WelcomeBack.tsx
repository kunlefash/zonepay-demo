import React from 'react';
import { useNavigate } from 'react-router-dom';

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
    padding: '56px 24px 24px',
  },
  heading: {
    fontSize: 28,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: '0 0 12px',
  },
  subtitle: {
    fontSize: 15,
    color: '#636e72',
    margin: '0 0 40px',
    lineHeight: '1.5',
  },
  continueBtn: {
    padding: 16,
    borderRadius: 12,
    background: 'linear-gradient(135deg, #6c5ce7 0%, #7c6cf7 100%)',
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
    width: '100%',
    textAlign: 'center' as const,
    boxShadow: '0 4px 20px rgba(108, 92, 231, 0.35)',
  },
  decorativeArea: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '32px 20px',
    opacity: 0.15,
  },
  fadedBlock: {
    width: 200,
    height: 80,
    borderRadius: 16,
    background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
  },
  bottomSection: {
    textAlign: 'center' as const,
    paddingBottom: 32,
  },
  newLabel: {
    fontSize: 10,
    fontWeight: 600,
    color: '#636e72',
    letterSpacing: 1.5,
    textTransform: 'uppercase' as const,
    margin: '0 0 6px',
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

export function J3WelcomeBack() {
  const navigate = useNavigate();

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
        <p style={s.subtitle}>
          Unlock your wallet and continue your premium checkout experience.
        </p>

        <button style={s.continueBtn} onClick={() => navigate('/j3/link-bank')}>
          Continue
        </button>
      </div>

      <div style={s.decorativeArea}>
        <div style={s.fadedBlock} />
      </div>

      <div style={s.bottomSection}>
        <p style={s.newLabel}>NEW TO ETHEREAL LEDGER?</p>
        <button style={s.createLink}>Create a new wallet</button>
      </div>
    </div>
  );
}

export default J3WelcomeBack;
