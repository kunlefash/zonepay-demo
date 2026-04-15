import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const banks = [
  { name: 'OPay', initials: 'OP', color: '#1DC468' },
  { name: 'ALAT by Wema', initials: 'AL', color: '#dc2626' },
  { name: 'FCMB', initials: 'FC', color: '#581c87' },
  { name: 'GTBank', initials: 'GT', color: '#e05206' },
  { name: 'Access Bank', initials: 'AB', color: '#f97316' },
  { name: 'First Bank', initials: 'FB', color: '#1e3a8a' },
  { name: 'Zenith Bank', initials: 'ZB', color: '#E2173A' },
  { name: 'UBA', initials: 'UB', color: '#E30613' },
];

export function BankSelector() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const prefix = pathname.startsWith('/j5')
    ? '/j5'
    : pathname.startsWith('/j3')
    ? '/j3'
    : pathname.startsWith('/j2')
    ? '/j2'
    : '/j1';

  const nextPage = prefix === '/j5' ? '/j5/review' : prefix === '/j2' ? '/j2/review' : prefix === '/j3' ? '/j3/phone' : `${prefix}/onboarding`;

  const handleWalletClick = () => {
    setLoading(true);
    setTimeout(() => navigate(nextPage), 2000);
  };

  const filtered = banks.filter(b => b.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={s.page}>
      <div style={s.wrapper}>
        {/* Header */}
        <div style={s.header}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 22, color: '#2d3436', cursor: 'pointer' }}
            onClick={() => navigate(-1)}
          >
            arrow_back
          </span>
          <span style={s.headerTitle}>Select Bank</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={s.poweredBy}>POWERED BY ZONEPAY</span>
            <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#6c5ce7', cursor: 'pointer' }}>info</span>
          </div>
        </div>

        <div style={s.body}>
          <h1 style={s.heading}>Select Bank</h1>

          {/* Info banner */}
          <div style={s.infoBanner}>
            <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#312e81', marginRight: 10, marginTop: 2, flexShrink: 0 }}>
              info
            </span>
            <span style={s.infoText}>
              You will be required to link your bank account to ZonePay wallet to complete transactions
            </span>
          </div>

          {/* ZonePay Wallet card */}
          <div style={s.walletCard} onClick={handleWalletClick}>
            <div style={s.walletIconWrap}>
              <span className="material-symbols-outlined" style={{ fontSize: 28, color: '#fff' }}>
                credit_card
              </span>
            </div>
            <div style={{ flex: 1 }}>
              <div style={s.walletTitle}>Pay with ZonePay Wallet</div>
              <div style={s.walletSub}>Fast, secure checkout</div>
            </div>
            <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#6c5ce7' }}>
              chevron_right
            </span>
          </div>

          {/* Search */}
          <div style={s.searchBox}>
            <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#636e72', marginRight: 10 }}>
              search
            </span>
            <input
              type="text"
              placeholder="Search for your bank..."
              style={s.searchInput}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Supported banks label */}
          <span style={s.sectionLabel}>SUPPORTED BANKS</span>

          {/* Bank list */}
          <div style={s.bankList}>
            {filtered.map((bank) => (
              <div key={bank.name} style={s.bankItem} onClick={() => navigate(nextPage)}>
                <div style={s.bankLeft}>
                  <div style={{ ...s.bankAvatar, background: bank.color }}>
                    <span style={s.bankInitials}>{bank.initials}</span>
                  </div>
                  <span style={s.bankName}>{bank.name}</span>
                </div>
                <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#636e72' }}>
                  chevron_right
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Loading overlay */}
      {loading && (
        <div style={s.loadingOverlay}>
          <div style={s.loadingContent}>
            <div style={s.logoCircle}>
              <img src="/zonepay-logo.svg" alt="ZonePay" style={{ width: 120 }} />
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1a1a4e', margin: '0 0 24px', textAlign: 'center' as const }}>Redirecting.....</h2>
            <div style={s.dotsRow}>
              <span style={{ ...s.dot, animationDelay: '0s' }} />
              <span style={{ ...s.dot, animationDelay: '0.2s' }} />
              <span style={{ ...s.dot, animationDelay: '0.4s' }} />
            </div>
          </div>
          <style>{`@keyframes bounce { 0%, 80%, 100% { transform: translateY(0); } 40% { transform: translateY(-12px); } }`}</style>
        </div>
      )}
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: '#ffffff',
    fontFamily: "'DM Sans', sans-serif",
    display: 'flex',
    justifyContent: 'center',
  },
  wrapper: { width: '100%', maxWidth: 400 },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 16px',
    borderBottom: '1px solid #e8e9ed',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: 600,
    color: '#2d3436',
  },
  poweredBy: {
    fontSize: 9,
    fontWeight: 700,
    color: '#6c5ce7',
    letterSpacing: 0.8,
  },
  body: {
    flex: 1,
    padding: '20px 20px 24px',
  },
  heading: {
    fontSize: 26,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: '0 0 16px 0',
  },
  infoBanner: {
    background: '#f0f7ff',
    borderRadius: 10,
    padding: '12px 16px',
    display: 'flex',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  infoText: {
    fontSize: 13,
    color: '#312e81',
    lineHeight: 1.5,
  },
  walletCard: {
    background: '#f0eef9',
    borderRadius: 16,
    padding: '20px 18px',
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    marginBottom: 24,
    cursor: 'pointer',
  },
  walletIconWrap: {
    width: 56,
    height: 56,
    borderRadius: '50%',
    background: '#6c5ce7',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  walletTitle: { fontSize: 17, fontWeight: 700, color: '#2d3436' },
  walletSub: { fontSize: 13, color: '#636e72', marginTop: 2 },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    border: '1px solid #dfe6e9',
    borderRadius: 10,
    padding: '12px 14px',
    marginBottom: 20,
  },
  searchInput: {
    border: 'none',
    outline: 'none',
    fontSize: 14,
    color: '#2d3436',
    fontFamily: "'DM Sans', sans-serif",
    flex: 1,
    background: 'transparent',
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: 700,
    color: '#636e72',
    letterSpacing: 1,
    marginBottom: 12,
    display: 'block',
  },
  bankList: {
    display: 'flex',
    flexDirection: 'column',
  },
  bankItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 0',
    borderBottom: '1px solid #f0f0f4',
    cursor: 'pointer',
  },
  bankLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
  },
  bankAvatar: {
    width: 42,
    height: 42,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankInitials: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: 0.5,
  },
  bankName: {
    fontSize: 15,
    fontWeight: 500,
    color: '#2d3436',
  },
  loadingOverlay: {
    position: 'fixed' as const,
    top: 0,
    bottom: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    width: '100%',
    maxWidth: 400,
    background: '#ffffff',
    zIndex: 999,
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingContent: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: 16,
  },
  logoCircle: {
    width: 160,
    height: 160,
    borderRadius: '50%',
    background: '#f0eef9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  loadingHeading: {
    fontSize: 20,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: 0,
  },
  loadingSubtext: {
    fontSize: 14,
    color: '#636e72',
    textAlign: 'center' as const,
    maxWidth: 300,
    margin: 0,
    lineHeight: 1.5,
  },
  dotsRow: {
    display: 'flex',
    gap: 8,
    marginTop: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: '50%',
    background: '#6c5ce7',
    animation: 'bounce 1.2s infinite ease-in-out',
  },
};
