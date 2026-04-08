import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const transactions = [
  { id: 'skywings-1', merchant: 'SkyWings Airlines', date: '05 Apr', amount: '₦185,000', status: 'SUCCESSFUL', icon: 'flight', statusColor: '#27ae60' },
  { id: 'shoprite', merchant: 'ShopRite Lekki', date: '03 Apr', amount: '₦12,450', status: 'SUCCESSFUL', icon: 'shopping_cart', statusColor: '#27ae60' },
  { id: 'bolt', merchant: 'Bolt Ride', date: '01 Apr', amount: '₦3,200', status: 'SUCCESSFUL', icon: 'directions_car', statusColor: '#27ae60' },
  { id: 'gtbank', merchant: 'GTBank Transfer', date: '28 Mar', amount: '₦50,000', status: 'PENDING', icon: 'swap_horiz', statusColor: '#f39c12' },
];

export function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const isJ4 = location.pathname.startsWith('/j4/') || location.pathname.startsWith('/j4-pay');
  const isJ4Pay = location.pathname.startsWith('/j4-pay');

  return (
    <div style={s.container}>
      {/* Dark Navy Header */}
      <div style={s.header}>
        <div style={s.headerTop}>
          <span style={{ ...s.logo, cursor: 'pointer' }} onClick={() => navigate('/')}>ZonePay</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#fff' }}>
            <span className="material-symbols-outlined" style={{ fontSize: 22 }}>notifications</span>
            <div style={s.avatar}>
              <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#fff' }}>person</span>
            </div>
          </div>
        </div>
        <p style={s.welcomeSub}>Welcome back</p>
        <h1 style={s.welcomeName}>Hello, Adaeze</h1>

        <div style={s.accountsSection}>
          <div style={s.accountsHeader}>
            <span style={s.accountsLabel}>LINKED ACCOUNTS</span>
            <button style={s.addBtn} onClick={() => navigate(isJ4 ? '/j4/add-account' : '/j1/bank-selector')}>+ Add Account</button>
          </div>
          <div style={s.accountsScroll}>
            <div style={s.accountCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>GTBANK</span>
                <span style={{ fontSize: 18 }}>🏦</span>
              </div>
              <p style={s.accountNumber}>**** 4521</p>
              <div style={{ display: 'flex', gap: 8 }}>
                <span style={{ ...s.badge, background: 'rgba(39,174,96,0.2)', color: '#27ae60' }}>ACTIVE</span>
                <span style={{ ...s.badge, background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.8)' }}>DEFAULT ACCOUNT</span>
              </div>
            </div>
            <div style={{ ...s.accountCard, opacity: 0.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>ACCESS</span>
                <span style={{ fontSize: 18 }}>🏦</span>
              </div>
              <p style={s.accountNumber}>**** 7832</p>
              <span style={{ ...s.badge, background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}>INACTIVE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div style={s.main}>
        {isJ4Pay && (
          <div style={{ background: '#f0eef9', borderRadius: 12, padding: 16, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }} onClick={() => navigate('/j4-pay/review')}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: '#6c5ce7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <span className="material-symbols-outlined" style={{ color: '#fff', fontSize: 24 }}>flight</span>
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#1a1a4e', margin: 0 }}>SkyWings Airlines — ₦185,000</p>
              <p style={{ fontSize: 12, color: '#636e72', margin: '2px 0 0' }}>Pending payment request</p>
            </div>
            <span className="material-symbols-outlined" style={{ color: '#6c5ce7', fontSize: 20 }}>arrow_forward</span>
          </div>
        )}
        <div style={s.txHeader}>
          <span style={s.txTitle}>RECENT TRANSACTIONS</span>
          <button style={s.viewAll} onClick={() => navigate(isJ4 ? '/j4/transactions' : '/j4/transactions')}>View All</button>
        </div>
        {transactions.map((tx, i) => (
          <div key={i} style={{ ...s.txItem, cursor: 'pointer' }} onClick={() => navigate(`/tx?id=${tx.id}`)}>
            <div style={s.txIcon}>
              <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#6c5ce7' }}>{tx.icon}</span>
            </div>
            <div style={{ flex: 1 }}>
              <p style={s.txMerchant}>{tx.merchant}</p>
              <p style={s.txDate}>{tx.date}</p>
            </div>
            <div style={{ textAlign: 'right' as const }}>
              <p style={s.txAmount}>{tx.amount}</p>
              <p style={{ fontSize: 10, fontWeight: 700, color: tx.statusColor, letterSpacing: 0.5 }}>{tx.status}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Nav */}
      <div style={s.bottomNav}>
        {[{ icon: 'home', label: 'HOME', active: true }, { icon: 'tune', label: 'SET LIMIT', active: false }, { icon: 'person', label: 'PROFILE', active: false }].map((t, i) => (
          <div key={i} style={s.navItem} onClick={i === 0 ? () => navigate('/dashboard') : undefined}>
            <span className="material-symbols-outlined" style={{ fontSize: 24, color: t.active ? '#4f46e5' : '#94a3b8', fontVariationSettings: t.active ? "'FILL' 1" : undefined }}>{t.icon}</span>
            <span style={{ fontSize: 10, color: t.active ? '#4f46e5' : '#94a3b8', fontWeight: 600, letterSpacing: 1 }}>{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff' },
  header: { background: '#1a1a4e', padding: '16px 16px 24px', borderRadius: '0 0 24px 24px' },
  headerTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  logo: { fontSize: 18, fontWeight: 700, color: '#fff' },
  avatar: { width: 32, height: 32, borderRadius: '50%', background: '#6c5ce7', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  welcomeSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 4 },
  welcomeName: { fontSize: 26, fontWeight: 700, color: '#fff', margin: 0, lineHeight: 1.2, marginBottom: 20 },
  accountsSection: {},
  accountsHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  accountsLabel: { fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.6)', letterSpacing: 1 },
  addBtn: { background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 20, padding: '6px 14px', fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },
  accountsScroll: { display: 'flex', gap: 12, overflowX: 'auto' as const },
  accountCard: { minWidth: 200, background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: 16, border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)' },
  accountNumber: { fontSize: 20, fontWeight: 700, color: '#fff', marginBottom: 10, letterSpacing: 1 },
  badge: { fontSize: 9, fontWeight: 700, letterSpacing: 0.5, padding: '3px 8px', borderRadius: 4, textTransform: 'uppercase' as const },
  main: { flex: 1, padding: '20px 16px 100px' },
  txHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  txTitle: { fontSize: 12, fontWeight: 700, color: '#1a1a4e', letterSpacing: 1 },
  viewAll: { background: 'none', border: 'none', color: '#6c5ce7', fontSize: 14, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },
  txItem: { display: 'flex', alignItems: 'center', gap: 12, padding: '14px 0', borderBottom: '1px solid #f5f5f5' },
  txIcon: { width: 44, height: 44, borderRadius: 12, background: '#f0eef9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  txMerchant: { fontSize: 15, fontWeight: 500, color: '#2d3436', margin: 0 },
  txDate: { fontSize: 13, color: '#636e72', margin: '2px 0 0' },
  txAmount: { fontSize: 15, fontWeight: 700, color: '#1a1a4e', margin: 0 },
  bottomNav: { position: 'fixed' as const, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '10px 0 20px', background: '#fff', borderTop: '1px solid #f0f0f0' },
  navItem: { display: 'flex', flexDirection: 'column' as const, alignItems: 'center', gap: 2, cursor: 'pointer' },
};
