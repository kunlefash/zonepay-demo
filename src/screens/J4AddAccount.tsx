import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BANKS = [
  'Access Bank', 'ALAT by Wema', 'Ecobank', 'Fidelity Bank',
  'First Bank', 'FCMB', 'GTBank', 'Heritage Bank', 'Keystone Bank',
  'Kuda Bank', 'Polaris Bank', 'Providus Bank', 'Stanbic IBTC',
  'Sterling Bank', 'UBA', 'Union Bank', 'Wema Bank', 'Zenith Bank',
];

export function J4AddAccount() {
  const navigate = useNavigate();
  const [bank, setBank] = useState('');
  const [account, setAccount] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [search, setSearch] = useState('');

  const isValid = bank !== '' && account.length === 10;
  const filtered = BANKS.filter(b => b.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={s.container}>
      <div style={s.card}>
        <div style={s.header}>
          <button style={s.backBtn} onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#6c5ce7' }}>arrow_back</span>
          </button>
          <h1 style={s.headerTitle}>Add Account</h1>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#636e72', cursor: 'pointer' }}>help_outline</span>
        </div>

        <div style={s.body}>
          <h2 style={s.heading}>Link a New Account</h2>
          <p style={s.sub}>Connect your bank account to enable seamless transfers and funding.</p>

          {/* Bank Name */}
          <div style={s.fieldGroup}>
            <label style={s.label}>BANK NAME</label>
            <div
              style={{ ...s.fieldRow, cursor: 'pointer' }}
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <span style={{ fontSize: 16, color: bank ? '#2d3436' : '#b2bec3', flex: 1 }}>
                {bank || 'Select Bank'}
              </span>
              <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#636e72' }}>expand_more</span>
            </div>
            <div style={s.underline} />
            {showDropdown && (
              <div style={s.dropdown}>
                <input
                  type="text" placeholder="Search..." value={search}
                  onChange={e => setSearch(e.target.value)}
                  style={s.dropdownSearch} autoFocus
                />
                <div style={s.dropdownList}>
                  {filtered.map(b => (
                    <div key={b} style={{ ...s.dropdownItem, background: bank === b ? '#f0eef9' : 'transparent' }}
                      onClick={() => { setBank(b); setShowDropdown(false); setSearch(''); }}>
                      {b}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Account Number */}
          <div style={s.fieldGroup}>
            <label style={s.label}>ACCOUNT NUMBER</label>
            <div style={s.fieldRow}>
              <input
                type="text" placeholder="0000000000" value={account}
                onChange={e => setAccount(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
                style={s.input} inputMode="numeric"
              />
              <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#636e72' }}>content_copy</span>
            </div>
            <div style={{ ...s.underline, background: account.length === 10 ? '#27ae60' : '#dfe6e9' }} />
          </div>

          {/* Info banner */}
          <div style={s.infoBanner}>
            <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#636e72', marginRight: 10, flexShrink: 0 }}>info</span>
            <span style={s.infoText}>A one-time transfer of ₦100 is required to verify account ownership.</span>
          </div>

        </div>
      </div>

      <div style={s.footer}>
        <button
          style={{ ...s.continueBtn, opacity: isValid ? 1 : 0.4, pointerEvents: isValid ? 'auto' : 'none' }}
          onClick={() => navigate('/j4/verify')}
        >
          Continue
        </button>
        <div style={s.securedRow}>
          <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#27ae60', marginRight: 4 }}>lock</span>
          <span style={s.securedText}>SECURED BY ZONEPAY</span>
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff' },
  card: { flex: 1, display: 'flex', flexDirection: 'column' as const },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px 12px' },
  backBtn: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' },
  headerTitle: { fontSize: 18, fontWeight: 700, color: '#1a1a4e', margin: 0 },
  body: { flex: 1, padding: '8px 24px 140px' },
  heading: { fontSize: 24, fontWeight: 700, color: '#1a1a4e', margin: '0 0 8px' },
  sub: { fontSize: 14, color: '#636e72', lineHeight: 1.5, margin: '0 0 32px' },
  fieldGroup: { marginBottom: 28, position: 'relative' as const },
  label: { fontSize: 12, fontWeight: 600, color: '#636e72', letterSpacing: 0.4, display: 'block', marginBottom: 8, textTransform: 'uppercase' as const },
  fieldRow: { display: 'flex', alignItems: 'center', paddingBottom: 8 },
  underline: { height: 2, background: '#dfe6e9', borderRadius: 1 },
  input: { flex: 1, border: 'none', outline: 'none', fontSize: 18, fontWeight: 500, color: '#2d3436', fontFamily: "'DM Sans', sans-serif", background: 'transparent', letterSpacing: 1 },
  dropdown: { position: 'absolute' as const, top: '100%', left: 0, right: 0, background: '#fff', border: '1px solid #dfe6e9', borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', zIndex: 50, overflow: 'hidden', marginTop: 4 },
  dropdownSearch: { width: '100%', padding: '12px 16px', border: 'none', borderBottom: '1px solid #f0f0f0', outline: 'none', fontSize: 14, fontFamily: "'DM Sans', sans-serif" },
  dropdownList: { maxHeight: 180, overflowY: 'auto' as const },
  dropdownItem: { padding: '12px 16px', fontSize: 15, color: '#2d3436', cursor: 'pointer' },
  infoBanner: { display: 'flex', alignItems: 'flex-start', background: '#f8f7ff', borderRadius: 12, padding: 16, marginBottom: 28 },
  infoText: { fontSize: 14, color: '#2d3436', lineHeight: 1.5 },
  footer: { position: 'fixed' as const, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, background: '#fff', padding: '16px 24px 28px', borderTop: '1px solid #f0f0f0' },
  continueBtn: { width: '100%', padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginBottom: 12, transition: 'opacity 0.2s' },
  securedRow: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
  securedText: { fontSize: 11, fontWeight: 700, color: '#636e72', letterSpacing: 1 },
};
