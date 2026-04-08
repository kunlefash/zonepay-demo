import React from 'react';
import { useNavigate } from 'react-router-dom';

const april = [
  { id: 'skywings-1', merchant: 'SkyWings Airlines', date: '07 Apr, 14:23', amount: '₦185,000', status: 'SUCCESSFUL', icon: 'flight', statusColor: '#27ae60' },
  { id: 'skywings-2', merchant: 'SkyWings Airlines', date: '05 Apr, 09:12', amount: '₦185,000', status: 'SUCCESSFUL', icon: 'flight', statusColor: '#27ae60' },
  { id: 'shoprite', merchant: 'ShopRite Lekki', date: '03 Apr, 16:45', amount: '₦12,450', status: 'SUCCESSFUL', icon: 'shopping_cart', statusColor: '#27ae60' },
  { id: 'bolt', merchant: 'Bolt Ride', date: '01 Apr, 22:10', amount: '₦3,200', status: 'SUCCESSFUL', icon: 'directions_car', statusColor: '#27ae60' },
];

const march = [
  { id: 'gtbank', merchant: 'GTBank Transfer', date: '28 Mar, 09:15', amount: '₦50,000', status: 'PENDING', icon: 'account_balance', statusColor: '#f39c12' },
  { id: 'chicken', merchant: 'Chicken Republic', date: '25 Mar, 13:30', amount: '₦4,800', status: 'SUCCESSFUL', icon: 'restaurant', statusColor: '#27ae60' },
  { id: 'mtn', merchant: 'MTN Airtime', date: '22 Mar, 08:00', amount: '₦2,000', status: 'SUCCESSFUL', icon: 'signal_cellular_alt', statusColor: '#27ae60' },
  { id: 'pep', merchant: 'PEP Stores', date: '18 Mar, 15:20', amount: '₦8,900', status: 'SUCCESSFUL', icon: 'storefront', statusColor: '#27ae60' },
  { id: 'uber', merchant: 'Uber Ride', date: '15 Mar, 19:45', amount: '₦5,600', status: 'FAILED', icon: 'directions_car', statusColor: '#e74c3c' },
  { id: 'access', merchant: 'Access Bank Transfer', date: '10 Mar, 11:30', amount: '₦25,000', status: 'SUCCESSFUL', icon: 'account_balance', statusColor: '#27ae60' },
];

function TxItem({ tx, onClick }: { tx: typeof april[0]; onClick: () => void }) {
  return (
    <div style={{ ...s.txItem, cursor: 'pointer' }} onClick={onClick}>
      <div style={s.txIcon}>
        <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#6c5ce7' }}>{tx.icon}</span>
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
  );
}

export function J4Transactions() {
  const navigate = useNavigate();

  return (
    <div style={s.container}>
      <div style={s.header}>
        <button style={s.backBtn} onClick={() => navigate('/j4/dashboard')}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#1a1a4e' }}>arrow_back</span>
        </button>
        <span style={s.headerTitle}>Transactions</span>
        <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#636e72', cursor: 'pointer' }}>tune</span>
      </div>

      <div style={s.body}>
        <p style={s.monthLabel}>APRIL 2026</p>
        {april.map((tx, i) => <TxItem key={`a${i}`} tx={tx} onClick={() => navigate(`/tx?id=${tx.id}`)} />)}

        <p style={{ ...s.monthLabel, marginTop: 24 }}>MARCH 2026</p>
        {march.map((tx, i) => <TxItem key={`m${i}`} tx={tx} onClick={() => navigate(`/tx?id=${tx.id}`)} />)}
      </div>

      <div style={s.bottomNav}>
        {[{ icon: 'home', label: 'Home', active: true }, { icon: 'tune', label: 'Set Limit', active: false }, { icon: 'person', label: 'Profile', active: false }].map((t, i) => (
          <div key={i} style={s.navItem} onClick={i === 0 ? () => navigate('/dashboard') : undefined}>
            <span className="material-symbols-outlined" style={{ fontSize: 24, color: t.active ? '#4f46e5' : '#94a3b8', fontVariationSettings: t.active ? "'FILL' 1" : undefined }}>{t.icon}</span>
            <span style={{ fontSize: 10, color: t.active ? '#4f46e5' : '#94a3b8', fontWeight: 600 }}>{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#f8f9fa' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', background: '#fff', borderBottom: '1px solid #f0f0f0' },
  backBtn: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' },
  headerTitle: { fontSize: 18, fontWeight: 700, color: '#1a1a4e' },
  body: { flex: 1, padding: '16px 16px 80px' },
  monthLabel: { fontSize: 12, fontWeight: 700, color: '#636e72', letterSpacing: 1, margin: '0 0 12px', textTransform: 'uppercase' as const },
  txItem: { display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', background: '#fff', borderRadius: 12, marginBottom: 8 },
  txIcon: { width: 40, height: 40, borderRadius: '50%', background: '#f0eef9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  txMerchant: { fontSize: 15, fontWeight: 600, color: '#1a1a4e', margin: 0 },
  txDate: { fontSize: 12, color: '#636e72', margin: '2px 0 0' },
  txAmount: { fontSize: 15, fontWeight: 700, color: '#1a1a4e', margin: 0 },
  bottomNav: { position: 'fixed' as const, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '10px 0 20px', background: '#fff', borderTop: '1px solid #f0f0f0' },
  navItem: { display: 'flex', flexDirection: 'column' as const, alignItems: 'center', gap: 2, cursor: 'pointer' },
};
