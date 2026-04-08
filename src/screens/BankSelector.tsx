import React from 'react';
import { useNavigate } from 'react-router-dom';

export function BankSelector() {
  const navigate = useNavigate();

  const banks = [
    { name: 'ALAT by Wema', color: '#dc2626' },
    { name: 'FCMB', color: '#581c87' },
    { name: 'GTBank', color: '#e05206' },
    { name: 'Access Bank', color: '#f97316' },
    { name: 'First Bank', color: '#1e3a8a' },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#2d3436' }}>
            arrow_back
          </span>
        </button>
        <span style={styles.headerTitle}>Select Bank</span>
        <span style={styles.poweredBy}>POWERED BY ZONEPAY</span>
      </div>

      <div style={styles.body}>
        <h1 style={styles.heading}>Select Bank</h1>

        <div style={styles.infoBanner}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#312e81', marginRight: 8 }}>
            info
          </span>
          <span style={styles.infoText}>
            You will be required to link your bank account to ZonePay wallet to
            complete transactions
          </span>
        </div>

        <div style={styles.featuredCard} onClick={() => navigate('/j1/onboarding')}>
          <div style={styles.featuredLeft}>
            <div style={styles.walletCircle}>
              <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#fff' }}>
                account_balance_wallet
              </span>
            </div>
            <div style={styles.featuredText}>
              <span style={styles.featuredTitle}>Pay with ZonePay Wallet</span>
              <span style={styles.featuredSub}>Fast, secure checkout</span>
            </div>
          </div>
          <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#6c5ce7' }}>
            chevron_right
          </span>
        </div>

        <div style={styles.searchBox}>
          <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#636e72', marginRight: 8 }}>
            search
          </span>
          <input
            type="text"
            placeholder="Search for your bank..."
            style={styles.searchInput}
            readOnly
          />
        </div>

        <span style={styles.sectionLabel}>SUPPORTED BANKS</span>

        <div style={styles.bankList}>
          {banks.map((bank, i) => (
            <div
              key={i}
              style={styles.bankItem}
              onClick={() => navigate('/j1/onboarding')}
            >
              <div style={styles.bankLeft}>
                <div style={{ ...styles.bankAvatar, background: bank.color }}>
                  <span style={styles.bankInitial}>
                    {bank.name.charAt(0)}
                  </span>
                </div>
                <span style={styles.bankName}>{bank.name}</span>
              </div>
              <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#636e72' }}>
                chevron_right
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    fontFamily: "'DM Sans', sans-serif",
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: '#ffffff',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    borderBottom: '1px solid #dfe6e9',
  },
  backBtn: {
    background: 'none',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
    display: 'flex',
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
  featuredCard: {
    background: '#f0eef9',
    borderRadius: 12,
    padding: '16px 18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    cursor: 'pointer',
  },
  featuredLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
  },
  walletCircle: {
    width: 44,
    height: 44,
    borderRadius: '50%',
    background: '#6c5ce7',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredText: {
    display: 'flex',
    flexDirection: 'column',
  },
  featuredTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: '#1a1a4e',
  },
  featuredSub: {
    fontSize: 13,
    color: '#636e72',
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    border: '1px solid #dfe6e9',
    borderRadius: 10,
    padding: '10px 14px',
    marginBottom: 20,
  },
  searchInput: {
    border: 'none',
    outline: 'none',
    fontSize: 14,
    color: '#636e72',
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
    borderBottom: '1px solid #dfe6e9',
    cursor: 'pointer',
  },
  bankLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
  },
  bankAvatar: {
    width: 40,
    height: 40,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankInitial: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 700,
  },
  bankName: {
    fontSize: 15,
    fontWeight: 500,
    color: '#2d3436',
  },
};
