import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BANKS = [
  { name: 'Access Bank', code: 'AB', color: '#f97316' },
  { name: 'ALAT by Wema', code: 'AW', color: '#dc2626' },
  { name: 'Ecobank', code: 'EC', color: '#0284c7' },
  { name: 'FCMB', code: 'FC', color: '#581c87' },
  { name: 'Fidelity Bank', code: 'FB', color: '#16a34a' },
  { name: 'First Bank', code: '1B', color: '#1e3a8a' },
  { name: 'GTBank', code: 'GT', color: '#e05206' },
  { name: 'Heritage Bank', code: 'HB', color: '#059669' },
  { name: 'Keystone Bank', code: 'KB', color: '#0369a1' },
  { name: 'Kuda Bank', code: 'KU', color: '#7c3aed' },
  { name: 'Polaris Bank', code: 'PB', color: '#6d28d9' },
  { name: 'Providus Bank', code: 'PR', color: '#b91c1c' },
  { name: 'Stanbic IBTC', code: 'SI', color: '#0052cc' },
  { name: 'Sterling Bank', code: 'SB', color: '#dc2626' },
  { name: 'UBA', code: 'UB', color: '#E30613' },
  { name: 'Union Bank', code: 'UN', color: '#1d4ed8' },
  { name: 'Wema Bank', code: 'WB', color: '#7c2d12' },
  { name: 'Zenith Bank', code: 'ZB', color: '#E2173A' },
];

export function J4AddAccount() {
  const navigate = useNavigate();
  const [bank, setBank] = useState('');
  const [account, setAccount] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [search, setSearch] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);

  const isValid = bank !== '' && account.length === 10;
  const filtered = BANKS.filter(b => b.name.toLowerCase().includes(search.toLowerCase()));
  const selectedBank = BANKS.find(b => b.name === bank);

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
        <h1 style={s.headerTitle}>Add Account</h1>
        <div style={{ width: 22 }} />
      </div>

      <div style={s.body}>
        {/* Info banner */}
        <div style={s.infoBanner}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#3498db', marginRight: 10, flexShrink: 0, marginTop: 1 }}>info</span>
          <span style={s.infoText}>A one-time transfer of ₦100 is required to verify account ownership</span>
        </div>

        {/* Bank dropdown */}
        <div style={s.fieldGroup}>
          <label style={s.label}>BANK</label>
          <div
            style={{ ...s.fieldRow, cursor: 'pointer', border: '1.5px solid #e8e9ed', borderRadius: 12, padding: '14px 16px' }}
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
              {selectedBank && (
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: selectedBank.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 9, fontWeight: 700, color: '#fff' }}>{selectedBank.code}</span>
                </div>
              )}
              <span style={{ fontSize: 16, fontWeight: 500, color: bank ? '#2d3436' : '#b2bec3' }}>
                {bank || 'Select Bank'}
              </span>
            </div>
            <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#636e72' }}>expand_more</span>
          </div>
          {showDropdown && (
            <div style={s.dropdown}>
              <input
                type="text" placeholder="Search..." value={search}
                onChange={e => setSearch(e.target.value)}
                style={s.dropdownSearch} autoFocus
              />
              <div style={s.dropdownList}>
                {filtered.map(b => (
                  <div key={b.name} style={{ ...s.dropdownItem, background: bank === b.name ? '#f0eef9' : 'transparent' }}
                    onClick={() => { setBank(b.name); setShowDropdown(false); setSearch(''); }}>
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
          <div style={{ border: '1.5px solid #e8e9ed', borderRadius: 12, padding: '14px 16px' }}>
            <input
              type="text" placeholder="0000000000" value={account}
              onChange={e => setAccount(e.target.value.replace(/[^0-9]/g, '').slice(0, 10))}
              style={s.input} inputMode="numeric"
            />
          </div>
        </div>

        {/* Verified badge */}
        {isValid && (
          <div style={s.verifiedBadge}>
            <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#27ae60', marginRight: 6 }}>check_circle</span>
            <div>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#27ae60' }}>VERIFIED: KEMI ADEYEMI</span>
              <span style={{ fontSize: 13, color: '#636e72', display: 'block', marginTop: 2 }}>FCMB &bull; 3012345678</span>
            </div>
          </div>
        )}

        {/* Link Account button */}
        <button
          style={{ ...s.linkBtn, opacity: isValid ? 1 : 0.4, pointerEvents: isValid ? 'auto' : 'none' }}
          onClick={() => setShowConfirm(true)}
        >
          Link Account
        </button>

        <p style={s.helperText}>This account will be available for future payments</p>
      </div>


      {/* Confirm bottom sheet */}
      {showConfirm && (
        <div style={s.sheetOverlay} onClick={() => setShowConfirm(false)}>
          <div style={s.sheet} onClick={e => e.stopPropagation()}>
            <div style={s.sheetHandle} />
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1a1a4e', margin: '0 0 8px', textAlign: 'center' }}>Confirm Account</h3>
            <p style={{ fontSize: 14, color: '#636e72', textAlign: 'center', margin: '0 0 20px', lineHeight: 1.5 }}>
              You are linking <strong>FCMB &bull; 3012345678</strong> (KEMI ADEYEMI) to your ZonePay wallet.
            </p>
            <button style={s.linkBtn} onClick={() => navigate('/j4/verify')}>
              Confirm &amp; Verify
            </button>
            <button style={s.cancelSheetBtn} onClick={() => setShowConfirm(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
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
  fieldRow: { display: 'flex', alignItems: 'center' },
  input: { flex: 1, border: 'none', outline: 'none', fontSize: 18, fontWeight: 500, color: '#2d3436', fontFamily: "'DM Sans', sans-serif", background: 'transparent', letterSpacing: 1 },
  dropdown: { position: 'absolute' as const, top: '100%', left: 0, right: 0, background: '#fff', border: '1px solid #e8e9ed', borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', zIndex: 50, overflow: 'hidden', marginTop: 4 },
  dropdownSearch: { width: '100%', padding: '12px 16px', border: 'none', borderBottom: '1px solid #f0f0f0', outline: 'none', fontSize: 14, fontFamily: "'DM Sans', sans-serif" },
  dropdownList: { maxHeight: 180, overflowY: 'auto' as const },
  dropdownItem: { padding: '12px 16px', fontSize: 15, color: '#2d3436', cursor: 'pointer', display: 'flex', alignItems: 'center' },
  verifiedBadge: { display: 'flex', alignItems: 'flex-start', background: '#eafaf1', borderRadius: 12, padding: 16, marginBottom: 24 },
  linkBtn: { width: '100%', padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginBottom: 12 },
  helperText: { fontSize: 13, color: '#636e72', textAlign: 'center' as const, margin: 0 },
  bottomNav: { position: 'fixed' as const, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, background: '#fff', display: 'flex', justifyContent: 'space-around', padding: '10px 0 20px', borderTop: '1px solid #e8e9ed' },
  navItem: { background: 'none', border: 'none', display: 'flex', flexDirection: 'column' as const, alignItems: 'center', cursor: 'pointer', padding: 0 },
  sheetOverlay: { position: 'fixed' as const, inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  sheet: { background: '#fff', borderRadius: '24px', padding: '12px 24px 32px', width: '100%', maxWidth: 390, margin: '0 16px' },
  sheetHandle: { width: 40, height: 4, borderRadius: 2, background: '#dfe6e9', margin: '0 auto 20px' },
  cancelSheetBtn: { width: '100%', padding: '14px 0', background: 'none', border: '1.5px solid #e8e9ed', borderRadius: 12, fontSize: 15, fontWeight: 600, color: '#636e72', fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },
};
