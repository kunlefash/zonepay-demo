import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const s: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: '#f7f8fc',
    fontFamily: "'DM Sans', sans-serif",
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 20px',
  },
  logo: {
    fontSize: 20,
    fontWeight: 700,
    color: '#6c5ce7',
  },
  menuBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#2d3436',
    padding: 0,
    display: 'flex',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0 20px',
  },
  spinnerWrap: {
    position: 'relative' as const,
    width: 120,
    height: 120,
    marginBottom: 32,
  },
  innerCircle: {
    position: 'absolute' as const,
    top: 10,
    left: 10,
    width: 100,
    height: 100,
    borderRadius: 50,
    background: '#f0eef9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 22,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: '0 0 8px',
    textAlign: 'center' as const,
  },
  subtitle: {
    fontSize: 14,
    color: '#636e72',
    margin: 0,
    textAlign: 'center' as const,
  },
  infoCard: {
    margin: '40px 20px 0',
    padding: '18px 20px',
    background: '#f0f0f4',
    borderRadius: 16,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  cartIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    background: '#e8e9ed',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  merchantLabel: {
    fontSize: 11,
    color: '#636e72',
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
    margin: 0,
  },
  merchantName: {
    fontSize: 15,
    fontWeight: 600,
    color: '#2d3436',
    margin: '2px 0 0',
  },
  amountLabel: {
    fontSize: 11,
    color: '#636e72',
    textTransform: 'uppercase' as const,
    letterSpacing: 0.5,
    margin: 0,
    textAlign: 'right' as const,
  },
  amountValue: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: '2px 0 0',
  },
  bottomNav: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: '10px 0 20px',
    borderTop: '1px solid #e8e9ed',
    background: '#ffffff',
  },
  navItem: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: 2,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px 12px',
  },
  navLabel: {
    fontSize: 11,
    color: '#636e72',
    fontWeight: 500,
  },
  navLabelActive: {
    fontSize: 11,
    color: '#6c5ce7',
    fontWeight: 700,
  },
};

const spinnerKeyframes = `
@keyframes spinArc {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
`;

export function J2Processing() {
  const navigate = useNavigate();
  const location = useLocation();
  const prefix = location.pathname.startsWith('/j5') ? '/j5' : '/j2';

  useEffect(() => {
    const t2 = setTimeout(() => navigate(`${prefix}/confirmation`), 4000);
    return () => {
      clearTimeout(t2);
    };
  }, [navigate, prefix]);

  return (
    <div style={s.page}>
      <style>{spinnerKeyframes}</style>

      <div style={s.header}>
        <img src="/zonepay-logo.svg" alt="ZonePay" style={{ height: 22 }} />
        <button style={s.menuBtn}>
          <span className="material-symbols-outlined" style={{ fontSize: 24 }}>menu</span>
        </button>
      </div>

      <div style={s.content}>
        <div style={s.spinnerWrap}>
          <svg width="120" height="120" viewBox="0 0 120 120" style={{ animation: 'spinArc 1.5s linear infinite' }}>
            <circle cx="60" cy="60" r="54" fill="none" stroke="#e8e9ed" strokeWidth="4" />
            <path
              d="M 60 6 A 54 54 0 0 1 114 60"
              fill="none"
              stroke="#6c5ce7"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
          <div style={s.innerCircle}>
            <span className="material-symbols-outlined" style={{ fontSize: 32, color: '#6c5ce7' }}>payments</span>
          </div>
        </div>

        <h2 style={s.heading}>Processing your payment...</h2>
        <p style={s.subtitle}>Confirming with Zenith Bank...</p>
      </div>

      <div style={s.infoCard}>
        <div style={s.infoLeft}>
          <div style={s.cartIcon}>
            <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#636e72' }}>shopping_cart</span>
          </div>
          <div>
            <p style={s.merchantLabel}>MERCHANT</p>
            <p style={s.merchantName}>Metro Supermarket</p>
          </div>
        </div>
        <div>
          <p style={s.amountLabel}>AMOUNT</p>
          <p style={s.amountValue}>{'\u20A6'}8,200</p>
        </div>
      </div>

      <div style={{ flex: 1 }} />

    </div>
  );
}

export default J2Processing;
