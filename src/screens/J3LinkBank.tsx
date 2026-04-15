import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BANKS = [
  { name: 'Access Bank', code: 'AB', color: '#f97316' },
  { name: 'ALAT by Wema', code: 'AW', color: '#dc2626' },
  { name: 'Ecobank Nigeria', code: 'EC', color: '#0284c7' },
  { name: 'FCMB', code: 'FC', color: '#581c87' },
  { name: 'Fidelity Bank', code: 'FB', color: '#16a34a' },
  { name: 'First Bank of Nigeria', code: '1B', color: '#1e3a8a' },
  { name: 'Guaranty Trust Bank (GTBank)', code: 'GT', color: '#e05206' },
  { name: 'Heritage Bank', code: 'HB', color: '#059669' },
  { name: 'Keystone Bank', code: 'KB', color: '#0369a1' },
  { name: 'Kuda Bank', code: 'KU', color: '#7c3aed' },
  { name: 'Polaris Bank', code: 'PB', color: '#6d28d9' },
  { name: 'Stanbic IBTC Bank', code: 'SI', color: '#0052cc' },
  { name: 'Sterling Bank', code: 'SB', color: '#dc2626' },
  { name: 'UBA', code: 'UB', color: '#E30613' },
  { name: 'Union Bank', code: 'UN', color: '#1d4ed8' },
  { name: 'Wema Bank', code: 'WB', color: '#7c2d12' },
  { name: 'Zenith Bank', code: 'ZB', color: '#E2173A' },
];

export function J3LinkBank() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [bank, setBank] = useState('');
  const [account, setAccount] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [bankSearch, setBankSearch] = useState('');

  const isAccountValid = account.replace(/\s/g, '').length === 10;
  const verifiedName = isAccountValid ? 'ADAEZE OKONKWO' : '';
  const selectedBank = BANKS.find(b => b.name === bank);

  const filtered = BANKS.filter(b =>
    b.name.toLowerCase().includes(bankSearch.toLowerCase())
  );

  const navItems = [
    { icon: 'home', label: 'Home', path: '/' },
    { icon: 'tune', label: 'Set Limit', path: '/set-limit' },
    { icon: 'person', label: 'Profile', path: '/profile' },
  ];

  return (
    <div style={s.container}>
      {/* Header */}
      <div style={s.header}>
        <button style={s.backBtn} onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#6c5ce7' }}>arrow_back</span>
        </button>
        <h1 style={s.headerTitle}>Link Bank Account</h1>
        <div style={{ width: 22 }} />
      </div>

      <div style={s.body}>
        {/* Info banner */}
        <div style={s.infoBanner}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#3498db', marginRight: 10, flexShrink: 0, marginTop: 1 }}>info</span>
          <span style={s.infoText}>Welcome back. Link a bank account to complete your payment.</span>
        </div>

        {/* Select Bank */}
        <div style={s.fieldGroup}>
          <label style={s.label}>BANK</label>
          <div
            style={{ ...s.fieldBox, cursor: 'pointer' }}
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
              {selectedBank && (
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: selectedBank.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 9, fontWeight: 700, color: '#fff' }}>{selectedBank.code}</span>
                </div>
              )}
              <span style={{ fontSize: 16, fontWeight: 500, color: bank ? '#2d3436' : '#b2bec3' }}>
                {bank || 'Select your bank'}
              </span>
            </div>
            <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#636e72' }}>
              {showDropdown ? 'arrow_drop_up' : 'arrow_drop_down'}
            </span>
          </div>
          {showDropdown && (
            <div style={s.dropdown}>
              <input
                type="text"
                placeholder="Search banks..."
                value={bankSearch}
                onChange={e => setBankSearch(e.target.value)}
                style={s.dropdownSearch}
                autoFocus
              />
              <div style={s.dropdownList}>
                {filtered.map(b => (
                  <div
                    key={b.name}
                    style={{ ...s.dropdownItem, background: bank === b.name ? '#f0eef9' : 'transparent' }}
                    onClick={() => { setBank(b.name); setShowDropdown(false); setBankSearch(''); }}
                  >
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: b.color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 10, flexShrink: 0 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: '#fff', letterSpacing: 0.5 }}>{b.code}</span>
                    </div>
                    {b.name}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Account Number */}
        <div style={s.fieldGroup}>
          <label style={s.label}>ACCOUNT NUMBER</label>
          <div style={s.fieldBox}>
            <input
              type="text"
              placeholder="Enter 10-digit account number"
              value={account}
              onChange={e => setAccount(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
              style={s.input}
              inputMode="numeric"
            />
            {isAccountValid && <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#27ae60' }}>check_circle</span>}
          </div>
        </div>

        {/* Verified badge */}
        {verifiedName && (
          <div style={s.verifiedBadge}>
            <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#27ae60', marginRight: 6 }}>check_circle</span>
            <div>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#27ae60' }}>VERIFIED: {verifiedName}</span>
              <span style={{ fontSize: 13, color: '#636e72', display: 'block', marginTop: 2 }}>GTBank &bull; {account}</span>
            </div>
          </div>
        )}

        {/* Link Account button */}
        <button
          style={{ ...s.linkBtn, opacity: isAccountValid && bank ? 1 : 0.4, pointerEvents: isAccountValid && bank ? 'auto' : 'none' }}
          onClick={() => navigate('/j3/confirm')}
        >
          Link Account
        </button>

        <p style={s.helperText}>This account will be available for future payments</p>
      </div>

    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#f7f8fc' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px 12px', background: '#fff' },
  backBtn: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' },
  headerTitle: { fontSize: 18, fontWeight: 700, color: '#1a1a4e', margin: 0 },
  body: { flex: 1, padding: '16px 24px 100px' },
  infoBanner: { display: 'flex', alignItems: 'flex-start', background: '#eaf4fd', borderRadius: 12, padding: 16, marginBottom: 24 },
  infoText: { fontSize: 14, color: '#2d3436', lineHeight: 1.5 },
  fieldGroup: { marginBottom: 20, position: 'relative' as const },
  label: { fontSize: 12, fontWeight: 600, color: '#636e72', letterSpacing: 0.4, display: 'block', marginBottom: 8, textTransform: 'uppercase' as const },
  fieldBox: { display: 'flex', alignItems: 'center', border: '1.5px solid #e8e9ed', borderRadius: 12, padding: '14px 16px', background: '#fff' },
  input: { flex: 1, border: 'none', outline: 'none', fontSize: 18, fontWeight: 500, color: '#2d3436', fontFamily: "'DM Sans', sans-serif", background: 'transparent', letterSpacing: 0.5 },
  verifiedBadge: { display: 'flex', alignItems: 'flex-start', background: '#eafaf1', borderRadius: 12, padding: 16, marginBottom: 24 },
  dropdown: { position: 'absolute' as const, top: '100%', left: 0, right: 0, background: '#fff', border: '1px solid #e8e9ed', borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', zIndex: 50, overflow: 'hidden', marginTop: 4 },
  dropdownSearch: { width: '100%', padding: '12px 16px', border: 'none', borderBottom: '1px solid #f0f0f0', outline: 'none', fontSize: 14, fontFamily: "'DM Sans', sans-serif", color: '#2d3436' },
  dropdownList: { maxHeight: 200, overflowY: 'auto' as const },
  dropdownItem: { padding: '12px 16px', fontSize: 15, color: '#2d3436', cursor: 'pointer', display: 'flex', alignItems: 'center' },
  linkBtn: { width: '100%', padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginBottom: 12, transition: 'opacity 0.2s' },
  helperText: { fontSize: 13, color: '#636e72', textAlign: 'center' as const, margin: 0 },
  bottomNav: { position: 'fixed' as const, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, background: '#fff', display: 'flex', justifyContent: 'space-around', padding: '10px 0 20px', borderTop: '1px solid #e8e9ed' },
  navItem: { background: 'none', border: 'none', display: 'flex', flexDirection: 'column' as const, alignItems: 'center', cursor: 'pointer', padding: 0 },
};
