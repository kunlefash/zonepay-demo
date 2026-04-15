import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type AuthPhase = 'none' | 'prompt' | 'scanning' | 'verified' | 'success';

const s: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: '#f7f8fc',
    fontFamily: "'DM Sans', sans-serif",
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    paddingBottom: 80,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 20px',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  logo: {
    fontSize: 20,
    fontWeight: 700,
    color: '#6c5ce7',
  },
  infoBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#636e72',
    padding: 0,
    display: 'flex',
    alignItems: 'center',
  },
  merchantSection: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '16px 20px 8px',
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    background: '#e8e9ed',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  merchantName: {
    fontSize: 18,
    fontWeight: 600,
    color: '#1a1a4e',
    margin: 0,
  },
  merchantSub: {
    fontSize: 13,
    color: '#636e72',
    margin: '4px 0 0',
  },
  amount: {
    fontSize: 32,
    fontWeight: 700,
    color: '#1a1a4e',
    textAlign: 'center' as const,
    margin: '16px 0 0',
  },
  fundingRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '24px 20px 12px',
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: 600,
    color: '#636e72',
    letterSpacing: 1,
    textTransform: 'uppercase' as const,
  },
  manageLink: {
    fontSize: 13,
    fontWeight: 600,
    color: '#6c5ce7',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif",
  },
  cardsScroll: {
    display: 'flex',
    gap: 12,
    overflowX: 'auto' as const,
    padding: '0 20px 8px',
    scrollbarWidth: 'none' as any,
  },
  card: {
    minWidth: 200,
    padding: '14px 16px',
    background: '#ffffff',
    borderRadius: 12,
    border: '2px solid #e8e9ed',
    cursor: 'pointer',
    position: 'relative' as const,
    flexShrink: 0,
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  cardSelected: {
    minWidth: 200,
    padding: '14px 16px',
    background: '#ffffff',
    borderRadius: 12,
    border: '2px solid #6c5ce7',
    cursor: 'pointer',
    position: 'relative' as const,
    flexShrink: 0,
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  mastercardCircles: {
    display: 'flex',
    alignItems: 'center',
    position: 'relative' as const,
    width: 30,
    height: 20,
  },
  activeBadge: {
    fontSize: 9,
    fontWeight: 700,
    color: '#27ae60',
    background: '#eafaf1',
    padding: '3px 8px',
    borderRadius: 10,
    letterSpacing: 0.5,
  },
  bankIconSmall: {
    width: 28,
    height: 28,
    borderRadius: 6,
    background: '#f0eef9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankName: {
    fontSize: 14,
    fontWeight: 600,
    color: '#2d3436',
    margin: 0,
  },
  bankAcct: {
    fontSize: 12,
    color: '#636e72',
    margin: '2px 0 0',
  },
  biometricSection: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '28px 20px 12px',
    gap: 8,
  },
  biometricText: {
    fontSize: 13,
    color: '#636e72',
    textAlign: 'center' as const,
  },
  payBtn: {
    margin: '16px 20px 0',
    padding: 16,
    borderRadius: 12,
    background: '#6c5ce7',
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
    width: 'calc(100% - 40px)',
    textAlign: 'center' as const,
  },
  secured: {
    textAlign: 'center' as const,
    fontSize: 12,
    color: '#636e72',
    marginTop: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  installBanner: {
    position: 'fixed' as const,
    bottom: 0,
    left: 0,
    right: 0,
    background: '#ffffff',
    borderTop: '1px solid #e8e9ed',
    padding: '12px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    zIndex: 10,
  },
  installIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    background: '#f0eef9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  installText: {
    flex: 1,
    fontSize: 13,
    fontWeight: 600,
    color: '#2d3436',
    lineHeight: '1.3',
  },
  installBtn: {
    padding: '8px 16px',
    borderRadius: 8,
    background: '#6c5ce7',
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
    flexShrink: 0,
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#636e72',
    padding: 4,
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
  },
};

export function J5PaymentReview() {
  const navigate = useNavigate();
  const [selectedCard, setSelectedCard] = useState(0);
  const [showBanner, setShowBanner] = useState(true);
  const [authPhase, setAuthPhase] = useState<AuthPhase>('none');

  const handlePay = () => {
    setAuthPhase('prompt');
  };

  const handleTapToAuth = () => {
    setAuthPhase('scanning');
    setTimeout(() => {
      setAuthPhase('verified');
      setTimeout(() => {
        setAuthPhase('success');
        setTimeout(() => navigate('/j5/processing'), 800);
      }, 800);
    }, 1500);
  };

  const cards = [
    { bank: 'GTBank', last4: '4521', color: '#e05206', initials: 'GT' },
    { bank: 'Access', last4: '7823', color: '#f97316', initials: 'AB' },
  ];

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div style={s.headerLeft}>
          <img src="/zonepay-logo.svg" alt="ZonePay" style={{ height: 22 }} />
        </div>
        <button style={s.infoBtn}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#636e72' }}>info</span>
        </button>
      </div>

      <div style={s.merchantSection}>
        <div style={s.avatarCircle}>
          <span className="material-symbols-outlined" style={{ fontSize: 28, color: '#636e72' }}>person</span>
        </div>
        <p style={s.merchantName}>SkyWings Airlines</p>
        <p style={s.merchantSub}>Flight booking - Order #4821</p>
      </div>

      <div style={s.amount}>{'\u20A6'}185,000</div>

      <div style={s.fundingRow}>
        <span style={s.sectionLabel}>FUNDING SOURCE</span>
        <button style={s.manageLink}>Manage</button>
      </div>

      <div style={s.cardsScroll}>
        {cards.map((c, i) => (
          <div
            key={i}
            style={selectedCard === i ? s.cardSelected : s.card}
            onClick={() => setSelectedCard(i)}
          >
            <div style={s.cardTop}>
              {/* Mastercard-style circles */}
              <div style={s.mastercardCircles}>
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#eb001b', position: 'absolute' as const, left: 0 }} />
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#f79e1b', position: 'absolute' as const, left: 10, opacity: 0.85 }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {selectedCard === i && <span style={s.activeBadge}>ACTIVE</span>}
                <div style={s.bankIconSmall}>
                  <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#6c5ce7' }}>account_balance</span>
                </div>
              </div>
            </div>
            <p style={s.bankName}>{c.bank}</p>
            <p style={s.bankAcct}>**** {c.last4}</p>
          </div>
        ))}
      </div>

      <div style={s.biometricSection}>
        <span className="material-symbols-outlined" style={{ fontSize: 36, color: '#636e72' }}>fingerprint</span>
        <span style={s.biometricText}>Biometric identification active</span>
      </div>

      <button style={{ ...s.payBtn, opacity: authPhase !== 'none' ? 0.6 : 1 }} onClick={authPhase === 'none' ? handlePay : undefined}>
        Pay {'\u20A6'}185,000
      </button>

      <div style={s.secured}>
        <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72' }}>lock</span>
        Secured by ZonePay
      </div>

      {authPhase === 'success' && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 16 }}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#27ae60', fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#27ae60' }}>Payment authorized</span>
        </div>
      )}

      {authPhase === 'prompt' && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 998, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setAuthPhase('none')}>
          <div style={{ background: '#fff', borderRadius: 20, padding: '28px 24px', textAlign: 'center' as const, width: 240, boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }} onClick={e => { e.stopPropagation(); handleTapToAuth(); }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#f0eef9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
              <span className="material-symbols-outlined" style={{ fontSize: 36, color: '#6c5ce7' }}>fingerprint</span>
            </div>
            <p style={{ fontSize: 15, fontWeight: 700, color: '#1a1a4e', margin: 0 }}>Confirm with your biometric</p>
          </div>
        </div>
      )}

      {(authPhase === 'scanning' || authPhase === 'verified') && (
        <div style={{ position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 400, zIndex: 999, padding: '60px 40px 0', display: 'flex', justifyContent: 'center' }}>
          <style>{`@keyframes faceSlideDown { from { opacity: 0; transform: translateY(-30px); } to { opacity: 1; transform: translateY(0); } }`}</style>
          <div style={{ background: '#f7f8fc', borderRadius: 20, padding: '24px 32px', textAlign: 'center' as const, boxShadow: '0 8px 40px rgba(0,0,0,0.15)', animation: 'faceSlideDown 0.3s ease-out' }}>
            <span className="material-symbols-outlined" style={{ fontSize: 48, color: authPhase === 'verified' ? '#27ae60' : '#6c5ce7', display: 'block', marginBottom: 8, fontVariationSettings: authPhase === 'verified' ? "'FILL' 1" : undefined }}>
              {authPhase === 'verified' ? 'check_circle' : 'fingerprint'}
            </span>
            <p style={{ fontSize: 14, fontWeight: 600, color: authPhase === 'verified' ? '#27ae60' : '#1a1a4e', margin: 0 }}>
              {authPhase === 'verified' ? 'Verified' : 'Scanning...'}
            </p>
          </div>
        </div>
      )}

      {showBanner && (
        <div style={s.installBanner}>
          <div style={s.installIcon}>
            <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#6c5ce7' }}>download</span>
          </div>
          <span style={s.installText}>Install ZonePay for faster checkout</span>
          <button style={s.installBtn}>Install</button>
          <button style={s.closeBtn} onClick={() => setShowBanner(false)}>
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>close</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default J5PaymentReview;
