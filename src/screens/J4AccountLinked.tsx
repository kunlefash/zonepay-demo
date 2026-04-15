import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function J4AccountLinked() {
  const navigate = useNavigate();
  const [animIn, setAnimIn] = useState(false);
  const [linkPhase, setLinkPhase] = useState<'pending' | 'success'>('pending');

  useEffect(() => {
    const t = setTimeout(() => setAnimIn(true), 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setLinkPhase('success'), 8000);
    return () => clearTimeout(t);
  }, []);

  const navItems = [
    { icon: 'home', label: 'Home', path: '/' },
    { icon: 'credit_card', label: 'Cards', path: '/cards' },
    { icon: 'payments', label: 'Payments', path: '/payments' },
    { icon: 'person', label: 'Profile', path: '/profile' },
  ];

  return (
    <div style={s.container}>
      <style>{`
        @keyframes checkPop {
          0% { transform: scale(0); }
          60% { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
        .linked-scroll::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Header */}
      <div style={s.header}>
        <button style={s.closeBtn} onClick={() => navigate('/j4/dashboard')}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#636e72' }}>close</span>
        </button>
        <h1 style={s.headerTitle}>Payment Complete</h1>
        <div style={{ width: 22 }} />
      </div>

      <div style={s.body}>
        {/* Payment Successful section */}
        <div style={{
          ...s.checkCircle,
          animation: animIn ? 'checkPop 0.5s cubic-bezier(0.34,1.56,0.64,1) 0.2s both' : 'none',
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 40, color: '#fff', fontVariationSettings: "'FILL' 1" }}>check</span>
        </div>

        <h2 style={s.title}>Payment Successful</h2>
        <p style={s.subtitle}>Your payment has been processed</p>

        {/* Amount card */}
        <div style={s.amountCard}>
          <span style={s.amountLabel}>Amount Paid</span>
          <span style={s.amountValue}>{'\u20A6'}185,000</span>
          <span style={s.amountMerchant}>SkyWings Airlines - Order #4821</span>
        </div>

        {/* NIBSS Account Linking Banner */}
        <div style={linkPhase === 'pending' ? s.nibssBannerAmber : s.nibssBannerGreen}>
          <div style={s.nibssIconRow}>
            <span
              className="material-symbols-outlined"
              style={{
                fontSize: 20,
                color: linkPhase === 'pending' ? '#f39c12' : '#27ae60',
                fontVariationSettings: linkPhase === 'success' ? "'FILL' 1" : undefined,
              }}
            >
              {linkPhase === 'pending' ? 'schedule' : 'check_circle'}
            </span>
            <span style={linkPhase === 'pending' ? s.nibssTitleAmber : s.nibssTitleGreen}>
              {linkPhase === 'pending' ? 'Linking your account...' : 'Account linked successfully'}
            </span>
          </div>
          <p style={linkPhase === 'pending' ? s.nibssTextAmber : s.nibssTextGreen}>
            {linkPhase === 'pending'
              ? 'This usually takes 2-5 minutes'
              : 'FCMB ****5678 is now ready for payments'}
          </p>
        </div>

        {/* Account card */}
        <div style={s.accountCard}>
          <div style={s.accountCardHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={s.bankIcon}>
                <span style={{ fontSize: 10, fontWeight: 700, color: '#fff' }}>FC</span>
              </div>
              <span style={{ fontSize: 16, fontWeight: 600, color: '#1a1a4e' }}>FCMB</span>
            </div>
            <span style={linkPhase === 'success' ? s.activeBadge : s.pendingBadge}>
              {linkPhase === 'success' ? 'Active' : 'Pending'}
            </span>
          </div>
          <div style={{ padding: '0 16px 16px' }}>
            <p style={{ fontSize: 14, fontWeight: 500, color: '#2d3436', margin: '0 0 2px' }}>KEMI ADEYEMI</p>
            <p style={{ fontSize: 13, color: '#636e72', margin: 0 }}>****5678</p>
          </div>
        </div>

        {/* Back to Dashboard button */}
        <button style={s.dashBtn} onClick={() => navigate('/j4/dashboard')}>
          Back to Dashboard
        </button>
      </div>

    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#f7f8fc' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px 12px', background: '#fff' },
  closeBtn: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' },
  headerTitle: { fontSize: 18, fontWeight: 700, color: '#1a1a4e', margin: 0 },
  body: { flex: 1, display: 'flex', flexDirection: 'column' as const, alignItems: 'center', padding: '32px 24px 100px' },
  checkCircle: { width: 72, height: 72, borderRadius: '50%', background: '#27ae60', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, boxShadow: '0 4px 16px rgba(39,174,96,0.25)' },
  title: { fontSize: 24, fontWeight: 700, color: '#1a1a4e', margin: '0 0 8px', textAlign: 'center' as const },
  subtitle: { fontSize: 14, color: '#636e72', margin: '0 0 20px', textAlign: 'center' as const },

  /* Amount card */
  amountCard: { width: '100%', background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', marginBottom: 20, textAlign: 'center' as const, display: 'flex', flexDirection: 'column' as const, alignItems: 'center', gap: 4 },
  amountLabel: { fontSize: 12, fontWeight: 600, color: '#636e72', letterSpacing: 0.5, textTransform: 'uppercase' as const },
  amountValue: { fontSize: 28, fontWeight: 700, color: '#1a1a4e' },
  amountMerchant: { fontSize: 13, color: '#636e72' },

  /* NIBSS banner - amber (pending) */
  nibssBannerAmber: { width: '100%', background: '#fef9ec', border: '1px solid #fde68a', borderRadius: 12, padding: 16, marginBottom: 20 },
  nibssTitleAmber: { fontSize: 15, fontWeight: 700, color: '#92400e' },
  nibssTextAmber: { fontSize: 13, color: '#a16207', margin: '6px 0 0', lineHeight: 1.5 },

  /* NIBSS banner - green (success) */
  nibssBannerGreen: { width: '100%', background: '#eafaf1', border: '1px solid #a7f3d0', borderRadius: 12, padding: 16, marginBottom: 20 },
  nibssTitleGreen: { fontSize: 15, fontWeight: 700, color: '#166534' },
  nibssTextGreen: { fontSize: 13, color: '#15803d', margin: '6px 0 0', lineHeight: 1.5 },

  nibssIconRow: { display: 'flex', alignItems: 'center', gap: 8 },

  /* Account card */
  accountCard: { width: '100%', background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden', marginBottom: 28 },
  accountCardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  bankIcon: { width: 32, height: 32, borderRadius: '50%', background: '#1a1a4e', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  activeBadge: { fontSize: 12, fontWeight: 600, color: '#27ae60', background: '#eafaf1', padding: '4px 12px', borderRadius: 20 },
  pendingBadge: { fontSize: 12, fontWeight: 600, color: '#f39c12', background: '#fef9ec', padding: '4px 12px', borderRadius: 20 },

  dashBtn: { width: '100%', padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },
};
