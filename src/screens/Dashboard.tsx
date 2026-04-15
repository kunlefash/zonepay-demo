import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { NibssBanner } from './NibssBanner';

const transactions = [
  { id: 'skywings-1', merchant: 'SkyWings Airlines', date: '05 Apr', amount: '₦185,000', status: 'SUCCESSFUL', statusColor: '#27ae60', icon: 'flight' },
  { id: 'shoprite-1', merchant: 'ShopRite Lekki', date: '03 Apr', amount: '₦12,450', status: 'SUCCESSFUL', statusColor: '#27ae60', icon: 'shopping_cart' },
  { id: 'bolt-1', merchant: 'Bolt Ride', date: '01 Apr', amount: '₦3,200', status: 'SUCCESSFUL', statusColor: '#27ae60', icon: 'directions_car' },
  { id: 'gtbank-1', merchant: 'GTBank Transfer', date: '28 Mar', amount: '₦50,000', status: 'PENDING', statusColor: '#f39c12', icon: 'swap_horiz' },
];

const linkedAccounts = [
  { name: 'GTBANK', number: '**** 4521', color: '#e05206', active: true, isDefault: true },
  { name: 'ACCESS', number: '**** 8923', color: '#f97316', active: true, isDefault: false },
];

export function Dashboard() {
  const navigate = useNavigate();
  const [nibssPending, setNibssPending] = useState(() => sessionStorage.getItem('nibss_pending') === '1');
  const [mandatePhase, setMandatePhase] = useState<'pending' | 'success' | 'none'>('pending');

  useEffect(() => {
    const val = sessionStorage.getItem('nibss_pending') === '1';
    setNibssPending(val);
  }, []);

  useEffect(() => {
    if (mandatePhase !== 'pending') return;
    const t = setTimeout(() => setMandatePhase('success'), 240000);
    return () => clearTimeout(t);
  }, [mandatePhase]);

  return (
    <div style={s.container}>
      <NibssBanner visible={nibssPending} onComplete={() => { sessionStorage.removeItem('nibss_pending'); setNibssPending(false); }} />

      {/* Dark Navy Header */}
      <div style={s.darkHeader}>
        <div style={s.headerTop}>
          <div style={s.headerLeft}>
            <img src="/zonepay-logo.svg" alt="ZonePay" style={{ height: 22 }} />
          </div>
          <span style={s.hiText}>Hi, Adaeze</span>
        </div>

        <p style={s.welcomeSub}>Welcome back</p>
        <div style={s.welcomeRow}>
          <h1 style={s.welcomeName}>Hello, Adaeze</h1>
          <button style={s.addAccBtn} onClick={() => navigate('/j4/add-account')}>+ Add Account</button>
        </div>

        {/* Pending mandate indicator */}
        {mandatePhase === 'pending' && (
          <div style={s.mandateBanner}>
            <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#f39c12', marginRight: 6 }}>schedule</span>
            <span style={s.mandateText}>Mandate setup for GTBank is currently pending</span>
          </div>
        )}
        {mandatePhase === 'success' && (
          <div style={{ ...s.mandateBanner, background: 'rgba(39,174,96,0.15)' }}>
            <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#27ae60', marginRight: 6, fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            <span style={{ ...s.mandateText, color: '#27ae60' }}>Account link successful</span>
          </div>
        )}

        {/* Linked account cards */}
        <div style={s.linkedScroll}>
          {linkedAccounts.map((acc, i) => (
            <div key={i} style={{ ...s.linkedCard, ...(i === 0 ? s.linkedCardPrimary : s.linkedCardSecondary) }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={s.linkedBankName}>{acc.name}</span>
                <div style={{ width: 28, height: 18, borderRadius: 3, background: acc.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 8, fontWeight: 700, color: '#fff' }}>{acc.name.substring(0, 2)}</span>
                </div>
              </div>
              <span style={s.linkedNumber}>{acc.number}</span>
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <span style={s.activeBadge}>ACTIVE</span>
                {acc.isDefault && <span style={s.defaultBadge}>DEFAULT ACCOUNT</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* White body */}
      <div style={s.body}>
        {/* Recent Transactions */}
        <div style={s.sectionHeader}>
          <span style={s.sectionTitle}>RECENT TRANSACTIONS</span>
          <button style={s.viewAllBtn} onClick={() => navigate('/j4/transactions')}>View All</button>
        </div>

        <div style={s.txList}>
          {transactions.map((tx) => (
            <div key={tx.id} style={s.txItem} onClick={() => navigate(`/tx?id=${tx.id}`)}>
              <div style={s.txIconWrap}>
                <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#636e72' }}>{tx.icon}</span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <span style={s.txMerchant}>{tx.merchant}</span>
                <span style={s.txDate}>{tx.date}</span>
              </div>
              <div style={{ textAlign: 'right' as const, flexShrink: 0 }}>
                <span style={s.txAmount}>{tx.amount}</span>
                <span style={{ ...s.txStatus, color: tx.statusColor }}>{tx.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Spacer */}
      <div style={{ height: 80 }} />

      {/* Bottom Nav */}
      <div style={s.bottomNav}>
        <div style={s.navItem} onClick={() => navigate('/dashboard')}>
          <div style={s.activeNavIcon}>
            <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#fff', fontVariationSettings: "'FILL' 1" }}>home</span>
          </div>
        </div>
        <div style={s.navItem} onClick={() => navigate('/set-limit')}>
          <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#94a3b8' }}>tune</span>
          <span style={s.navLabel}>Set Limit</span>
        </div>
        <div style={s.navItem} onClick={() => navigate('/profile')}>
          <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#94a3b8' }}>person</span>
          <span style={s.navLabel}>Profile</span>
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#f7f8fc' },

  /* Dark navy header */
  darkHeader: { background: '#1a1a4e', padding: '16px 20px 0', borderRadius: '0 0 24px 24px' },
  headerTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  headerLeft: { display: 'flex', alignItems: 'center', gap: 8 },
  logoText: { fontSize: 18, fontWeight: 700, color: '#fff' },
  hiText: { fontSize: 14, fontWeight: 500, color: 'rgba(255,255,255,0.7)' },
  welcomeSub: { fontSize: 13, color: 'rgba(255,255,255,0.5)', margin: '0 0 4px' },
  welcomeRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  welcomeName: { fontSize: 22, fontWeight: 700, color: '#fff', margin: 0 },
  addAccBtn: { background: 'rgba(108,92,231,0.3)', color: '#a29bfe', border: '1px solid rgba(108,92,231,0.5)', borderRadius: 20, padding: '6px 16px', fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', whiteSpace: 'nowrap' as const },

  /* Mandate banner */
  mandateBanner: { background: 'rgba(243,156,18,0.15)', borderRadius: 8, padding: '8px 12px', display: 'flex', alignItems: 'center', marginBottom: 12 },
  mandateText: { fontSize: 12, fontWeight: 500, color: '#f39c12' },

  /* Linked account cards */
  linkedScroll: { display: 'flex', gap: 12, overflowX: 'auto' as const, paddingBottom: 20 },
  linkedCard: { minWidth: 180, borderRadius: 12, padding: 16, flexShrink: 0 },
  linkedCardPrimary: { background: '#2a2a6e' },
  linkedCardSecondary: { background: '#2a2a6e', opacity: 0.7 },
  linkedBankName: { fontSize: 12, fontWeight: 700, color: '#fff', letterSpacing: 0.5 },
  linkedNumber: { fontSize: 18, fontWeight: 700, color: '#fff', letterSpacing: 2 },
  activeBadge: { fontSize: 9, fontWeight: 700, color: '#27ae60', background: 'rgba(39,174,96,0.15)', padding: '3px 8px', borderRadius: 4, letterSpacing: 0.5 },
  defaultBadge: { fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.1)', padding: '3px 8px', borderRadius: 4, letterSpacing: 0.5 },

  /* White body */
  body: { padding: '20px 20px 0' },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 11, fontWeight: 700, color: '#636e72', letterSpacing: 1 },
  viewAllBtn: { background: 'none', border: 'none', color: '#6c5ce7', fontSize: 13, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },

  /* Transaction list */
  txList: { display: 'flex', flexDirection: 'column' as const, gap: 4 },
  txItem: { display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: '1px solid #f0f0f4', cursor: 'pointer' },
  txIconWrap: { width: 44, height: 44, borderRadius: '50%', background: '#f7f8fc', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid #e8e9ed' },
  txMerchant: { display: 'block', fontSize: 15, fontWeight: 600, color: '#2d3436' },
  txDate: { display: 'block', fontSize: 12, color: '#636e72', marginTop: 2 },
  txAmount: { display: 'block', fontSize: 15, fontWeight: 700, color: '#1a1a4e' },
  txStatus: { display: 'block', fontSize: 10, fontWeight: 700, letterSpacing: 0.5, marginTop: 2 },

  /* Bottom nav */
  bottomNav: { position: 'fixed' as const, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '10px 0 20px', background: '#fff', borderTop: '1px solid #e8e9ed' },
  navItem: { display: 'flex', flexDirection: 'column' as const, alignItems: 'center', gap: 2, cursor: 'pointer' },
  activeNavIcon: { width: 40, height: 40, borderRadius: '50%', background: '#6c5ce7', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  navLabel: { fontSize: 10, color: '#94a3b8', fontWeight: 600 },
};
