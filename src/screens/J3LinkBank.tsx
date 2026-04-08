import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const NIGERIAN_BANKS = [
  'Access Bank', 'ALAT by Wema', 'Ecobank Nigeria', 'Fidelity Bank',
  'First Bank of Nigeria', 'FCMB', 'Guaranty Trust Bank (GTBank)',
  'Heritage Bank', 'Keystone Bank', 'Kuda Bank', 'Polaris Bank',
  'Stanbic IBTC Bank', 'Sterling Bank', 'UBA', 'Union Bank',
  'Wema Bank', 'Zenith Bank',
];

export function J3LinkBank() {
  const navigate = useNavigate();
  const [bank, setBank] = useState('Guaranty Trust Bank (GTBank)');
  const [account, setAccount] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [bankSearch, setBankSearch] = useState('');

  const isAccountValid = account.replace(/\s/g, '').length === 10;
  const verifiedName = isAccountValid ? 'ADAEZE OKONKWO' : '';

  const filtered = NIGERIAN_BANKS.filter(b =>
    b.toLowerCase().includes(bankSearch.toLowerCase())
  );

  return (
    <div style={s.container}>
      <div style={s.header}>
        <span style={s.logo}>ZonePay</span>
        <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#636e72', cursor: 'pointer' }}>help_outline</span>
      </div>

      <div style={s.body}>
        <h1 style={s.heading}>Link Your Bank Account</h1>
        <p style={s.sub}>Welcome back. To complete your payment, link a bank account</p>

        {/* Select Bank */}
        <div style={s.fieldGroup}>
          <label style={s.fieldLabel}>SELECT BANK</label>
          <div
            style={{ ...s.fieldRow, borderBottom: `2px solid ${bank ? '#6c5ce7' : '#dfe6e9'}`, cursor: 'pointer', position: 'relative' as const }}
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#e05206', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: '#fff' }}>GT</span>
              </div>
              <span style={{ fontSize: 16, fontWeight: 500, color: '#2d3436' }}>{bank || 'Select your bank'}</span>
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
                    key={b}
                    style={{ ...s.dropdownItem, background: bank === b ? '#f0eef9' : 'transparent' }}
                    onClick={() => { setBank(b); setShowDropdown(false); setBankSearch(''); }}
                  >
                    {b}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Account Number */}
        <div style={s.fieldGroup}>
          <label style={s.fieldLabel}>ACCOUNT NUMBER</label>
          <div style={{ ...s.fieldRow, borderBottom: `2px solid ${isAccountValid ? '#27ae60' : account ? '#6c5ce7' : '#dfe6e9'}` }}>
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
          {verifiedName && (
            <div style={s.verifiedBadge}>
              <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#27ae60', marginRight: 4 }}>check</span>
              <span style={{ fontSize: 14, fontWeight: 500, color: '#27ae60' }}>Verified: {verifiedName}</span>
            </div>
          )}
        </div>
      </div>

      <div style={s.footer}>
        <button
          style={{ ...s.continueBtn, opacity: isAccountValid && bank ? 1 : 0.4, pointerEvents: isAccountValid && bank ? 'auto' : 'none' }}
          onClick={() => navigate('/j3/biometric')}
        >
          Continue
        </button>
        <div style={s.securedRow}>
          <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72', marginRight: 4 }}>verified_user</span>
          <span style={{ fontSize: 12, color: '#636e72' }}>Secured by ZonePay</span>
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid #f0f0f0' },
  logo: { fontSize: 20, fontWeight: 700, color: '#1a1a4e' },
  body: { flex: 1, padding: '24px 20px 140px' },
  heading: { fontSize: 26, fontWeight: 700, color: '#1a1a4e', margin: '0 0 8px', lineHeight: 1.2 },
  sub: { fontSize: 14, color: '#636e72', lineHeight: 1.5, margin: '0 0 36px' },
  fieldGroup: { marginBottom: 28, position: 'relative' as const },
  fieldLabel: { fontSize: 12, fontWeight: 600, color: '#636e72', letterSpacing: 0.4, marginBottom: 10, display: 'block', textTransform: 'uppercase' as const },
  fieldRow: { display: 'flex', alignItems: 'center', paddingBottom: 8, transition: 'border-color 0.2s' },
  input: { flex: 1, border: 'none', outline: 'none', fontSize: 18, fontWeight: 500, color: '#2d3436', fontFamily: "'DM Sans', sans-serif", background: 'transparent', letterSpacing: 0.5 },
  verifiedBadge: { display: 'flex', alignItems: 'center', marginTop: 8 },
  dropdown: { position: 'absolute' as const, top: '100%', left: 0, right: 0, background: '#fff', border: '1px solid #dfe6e9', borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', zIndex: 50, overflow: 'hidden', marginTop: 4 },
  dropdownSearch: { width: '100%', padding: '12px 16px', border: 'none', borderBottom: '1px solid #f0f0f0', outline: 'none', fontSize: 14, fontFamily: "'DM Sans', sans-serif", color: '#2d3436' },
  dropdownList: { maxHeight: 200, overflowY: 'auto' as const },
  dropdownItem: { padding: '12px 16px', fontSize: 15, color: '#2d3436', cursor: 'pointer' },
  footer: { position: 'fixed' as const, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, background: '#fff', padding: '16px 20px 28px', borderTop: '1px solid #f0f0f0' },
  continueBtn: { width: '100%', padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', transition: 'opacity 0.2s' },
  securedRow: { display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 12 },
};
