import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

type AuthPhase = 'idle' | 'scanning' | 'success';

const fundingSources = [
  { id: 'gt', name: 'GTBank', acct: '**** 4521', color: '#e05206', initials: 'GT', active: true },
  { id: 'ac', name: 'Access Bank', acct: '**** 7832', color: '#f97316', initials: 'AC', active: false },
  { id: 'ub', name: 'UBA', acct: '**** 3190', color: '#c0392b', initials: 'UB', active: false },
];

export function J2PaymentReview() {
  const navigate = useNavigate();
  const location = useLocation();
  const prefix = location.pathname.startsWith('/j4-pay') ? '/j4-pay' : '/j2';
  const [selected, setSelected] = useState('gt');
  const [authPhase, setAuthPhase] = useState<AuthPhase>('idle');

  const handlePay = () => {
    setAuthPhase('scanning');
    setTimeout(() => {
      setAuthPhase('success');
      setTimeout(() => navigate(`${prefix}/processing`), 1200);
    }, 2500);
  };

  return (
    <div style={s.container}>
      <style>{`
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes scanLine { 0% { top: 10%; } 100% { top: 85%; } }
        @keyframes checkPop { 0% { transform: scale(0); } 60% { transform: scale(1.2); } 100% { transform: scale(1); } }
      `}</style>

      {/* Biometric Auth Overlay */}
      {authPhase !== 'idle' && (
        <div style={s.authOverlay}>
          <div style={s.authBox}>
            {authPhase === 'scanning' && (
              <>
                <div style={s.scanFrame}>
                  <div style={s.cornerTL} /><div style={s.cornerTR} />
                  <div style={s.cornerBL} /><div style={s.cornerBR} />
                  <span className="material-symbols-outlined" style={{ fontSize: 64, color: '#6c5ce7', animation: 'pulse 1s ease-in-out infinite' }}>face</span>
                  <div style={s.scanLine} />
                </div>
                <p style={s.authTitle}>Authenticating payment...</p>
                <p style={s.authSub}>Look at the camera to authenticate</p>
              </>
            )}
            {authPhase === 'success' && (
              <>
                <div style={s.successCircle}>
                  <span className="material-symbols-outlined" style={{ fontSize: 56, color: '#fff', animation: 'checkPop 0.5s cubic-bezier(0.34,1.56,0.64,1)' }}>check</span>
                </div>
                <p style={{ ...s.authTitle, color: '#27ae60' }}>Payment Authorized!</p>
                <p style={s.authSub}>Processing your transaction...</p>
              </>
            )}
          </div>
        </div>
      )}

      <div style={s.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#6c5ce7' }}>account_balance_wallet</span>
          <span style={s.logo}>ZonePay</span>
        </div>
        <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#636e72', cursor: 'pointer' }}>help_outline</span>
      </div>

      <div style={s.body}>
        {/* Merchant Card */}
        <div style={s.merchantCard}>
          <div style={s.merchantAvatar}>
            <span className="material-symbols-outlined" style={{ fontSize: 28, color: '#636e72' }}>flight</span>
          </div>
          <h2 style={s.merchantName}>SkyWings Airlines</h2>
          <p style={s.merchantSub}>Flight booking – Order #4821</p>
        </div>

        <h1 style={s.amount}>₦185,000</h1>

        {/* Funding Source — scrollable & selectable */}
        <div style={s.fundingSection}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={s.fundingLabel}>FUNDING SOURCE</span>
            <button style={s.manageBtn}>Manage</button>
          </div>
          <div style={s.cardsScroll}>
            {fundingSources.map(src => {
              const isSelected = selected === src.id;
              return (
                <div
                  key={src.id}
                  style={{
                    ...s.bankCard,
                    borderColor: isSelected ? '#6c5ce7' : '#dfe6e9',
                    borderWidth: isSelected ? 2 : 1.5,
                    background: isSelected ? '#faf9ff' : '#fff',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onClick={() => setSelected(src.id)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <div style={{ ...s.bankLogo, background: src.color }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: '#fff' }}>{src.initials}</span>
                    </div>
                    {isSelected && (
                      <div style={s.activeBadge}>
                        <span className="material-symbols-outlined" style={{ fontSize: 12, color: '#27ae60', marginRight: 2 }}>check_circle</span>
                        <span style={{ fontSize: 10, fontWeight: 700, color: '#27ae60' }}>ACTIVE</span>
                      </div>
                    )}
                  </div>
                  <p style={s.bankName}>{src.name}</p>
                  <p style={s.bankAcct}>{src.acct}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Biometric indicator */}
        <div style={s.bioRow}>
          <span className="material-symbols-outlined" style={{ fontSize: 32, color: '#6c5ce7', opacity: 0.6 }}>face</span>
          <p style={s.bioText}>Face ID active</p>
        </div>
      </div>

      {/* Pay Button */}
      <div style={s.footer}>
        <button style={s.payBtn} onClick={handlePay}>
          Pay ₦185,000
        </button>
        <div style={s.securedRow}>
          <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72', marginRight: 4 }}>lock</span>
          <span style={{ fontSize: 12, color: '#636e72' }}>Secured by ZonePay</span>
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px' },
  logo: { fontSize: 18, fontWeight: 700, color: '#1a1a4e' },
  body: { flex: 1, padding: '0 20px 140px' },
  merchantCard: { background: '#f0eef9', borderRadius: 16, padding: '28px 20px 20px', textAlign: 'center' as const, marginBottom: 4 },
  merchantAvatar: { width: 56, height: 56, borderRadius: '50%', background: '#e8e6f0', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' },
  merchantName: { fontSize: 18, fontWeight: 700, color: '#1a1a4e', margin: '0 0 4px' },
  merchantSub: { fontSize: 13, color: '#636e72', margin: 0 },
  amount: { fontSize: 32, fontWeight: 800, color: '#1a1a4e', textAlign: 'center' as const, margin: '20px 0 32px' },
  fundingSection: { marginBottom: 32 },
  fundingLabel: { fontSize: 11, fontWeight: 700, color: '#636e72', letterSpacing: 1 },
  manageBtn: { background: 'none', border: 'none', color: '#6c5ce7', fontSize: 14, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },
  cardsScroll: { display: 'flex', gap: 12, overflowX: 'auto' as const, paddingBottom: 4, WebkitOverflowScrolling: 'touch' as any },
  bankCard: { minWidth: 160, flexShrink: 0, border: '1.5px solid #dfe6e9', borderRadius: 12, padding: 16 },
  bankLogo: { width: 32, height: 20, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  activeBadge: { display: 'flex', alignItems: 'center' },
  bankName: { fontSize: 15, fontWeight: 600, color: '#1a1a4e', margin: '0 0 2px' },
  bankAcct: { fontSize: 13, color: '#636e72', margin: 0 },
  bioRow: { display: 'flex', flexDirection: 'column' as const, alignItems: 'center', gap: 8 },
  bioText: { fontSize: 14, color: '#636e72' },
  footer: { position: 'fixed' as const, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, background: '#fff', padding: '16px 20px 28px', borderTop: '1px solid #f0f0f0' },
  payBtn: { width: '100%', padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },
  securedRow: { display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  // Auth overlay
  authOverlay: { position: 'fixed' as const, inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  authBox: { display: 'flex', flexDirection: 'column' as const, alignItems: 'center', padding: 32 },
  scanFrame: { width: 180, height: 180, borderRadius: 32, position: 'relative' as const, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, overflow: 'hidden' },
  cornerTL: { position: 'absolute' as const, top: 0, left: 0, width: 40, height: 40, borderTop: '3px solid #6c5ce7', borderLeft: '3px solid #6c5ce7', borderRadius: '12px 0 0 0' },
  cornerTR: { position: 'absolute' as const, top: 0, right: 0, width: 40, height: 40, borderTop: '3px solid #6c5ce7', borderRight: '3px solid #6c5ce7', borderRadius: '0 12px 0 0' },
  cornerBL: { position: 'absolute' as const, bottom: 0, left: 0, width: 40, height: 40, borderBottom: '3px solid #6c5ce7', borderLeft: '3px solid #6c5ce7', borderRadius: '0 0 0 12px' },
  cornerBR: { position: 'absolute' as const, bottom: 0, right: 0, width: 40, height: 40, borderBottom: '3px solid #6c5ce7', borderRight: '3px solid #6c5ce7', borderRadius: '0 0 12px 0' },
  scanLine: { position: 'absolute' as const, left: 10, right: 10, height: 2, background: 'linear-gradient(90deg, transparent, #6c5ce7, transparent)', animation: 'scanLine 1.5s ease-in-out infinite alternate' },
  authTitle: { fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 },
  authSub: { fontSize: 14, color: 'rgba(255,255,255,0.6)' },
  successCircle: { width: 100, height: 100, borderRadius: '50%', background: '#27ae60', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, boxShadow: '0 0 40px rgba(39,174,96,0.4)' },
};
