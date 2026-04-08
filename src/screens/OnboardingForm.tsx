import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const NIGERIAN_BANKS = [
  'Access Bank', 'ALAT by Wema', 'Citibank Nigeria', 'Ecobank Nigeria',
  'Fidelity Bank', 'First Bank of Nigeria', 'First City Monument Bank (FCMB)',
  'Globus Bank', 'Guaranty Trust Bank (GTBank)', 'Heritage Bank',
  'Jaiz Bank', 'Keystone Bank', 'Kuda Microfinance Bank', 'Lotus Bank',
  'Opay', 'Palmpay', 'Parallex Bank', 'Polaris Bank', 'Providus Bank',
  'Stanbic IBTC Bank', 'Standard Chartered Bank', 'Sterling Bank',
  'SunTrust Bank', 'TAJBank', 'Titan Trust Bank', 'Union Bank of Nigeria',
  'United Bank for Africa (UBA)', 'Unity Bank', 'VFD Microfinance Bank',
  'Wema Bank', 'Zenith Bank',
];

export function OnboardingForm() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [bank, setBank] = useState('');
  const [account, setAccount] = useState('');
  const [showBankDropdown, setShowBankDropdown] = useState(false);
  const [bankSearch, setBankSearch] = useState('');

  const isPhoneValid = phone.replace(/\s/g, '').length >= 10;
  const isAccountValid = account.replace(/\s/g, '').length === 10;
  const canContinue = isPhoneValid && bank !== '' && isAccountValid;

  const filteredBanks = NIGERIAN_BANKS.filter(b =>
    b.toLowerCase().includes(bankSearch.toLowerCase())
  );

  const verifiedName = isAccountValid ? 'ADAEZE OKONKWO' : '';

  return (
    <div style={s.container}>
      <div style={s.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button style={s.backBtn} onClick={() => navigate('/j1/bank-selector')}>
            <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#2d3436' }}>arrow_back</span>
          </button>
          <span style={s.logo}>ZonePay</span>
        </div>
        <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#636e72', cursor: 'pointer' }}>help_outline</span>
      </div>

      {/* Step indicator */}
      <div style={s.stepBar}>
        <div style={s.stepDot} /><div style={s.stepDotActive} /><div style={s.stepDot} />
        <span style={s.stepText}>Step 2 of 4</span>
      </div>

      <div style={s.body}>
        <h1 style={s.heading}>Link Your Account to ZonePay</h1>
        <p style={s.subtitle}>You will be required to link your bank account to ZonePay wallet to complete transactions</p>

        {/* Phone */}
        <div style={s.fieldGroup}>
          <label style={s.fieldLabel}>PHONE NUMBER</label>
          <div style={{ ...s.fieldRow, borderBottom: `2px solid ${phone ? '#6c5ce7' : '#dfe6e9'}` }}>
            <span style={{ fontSize: 18, marginRight: 8 }}>🇳🇬</span>
            <span style={{ fontSize: 16, fontWeight: 600, color: '#1a1a4e', marginRight: 8 }}>+234</span>
            <input
              type="tel"
              placeholder="801 234 5678"
              value={phone}
              onChange={e => setPhone(e.target.value.replace(/[^0-9\s]/g, '').slice(0, 13))}
              style={s.input}
            />
            {isPhoneValid && <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#27ae60' }}>check_circle</span>}
          </div>
        </div>

        {/* Bank Dropdown */}
        <div style={s.fieldGroup}>
          <label style={s.fieldLabel}>SELECT BANK</label>
          <div
            style={{ ...s.fieldRow, borderBottom: `2px solid ${bank ? '#6c5ce7' : '#dfe6e9'}`, cursor: 'pointer' }}
            onClick={() => setShowBankDropdown(!showBankDropdown)}
          >
            <span style={{ fontSize: 16, fontWeight: 500, color: bank ? '#2d3436' : '#b2bec3', flex: 1 }}>
              {bank || 'Select your bank'}
            </span>
            <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#636e72' }}>
              {showBankDropdown ? 'arrow_drop_up' : 'arrow_drop_down'}
            </span>
          </div>
          {showBankDropdown && (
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
                {filteredBanks.map(b => (
                  <div
                    key={b}
                    style={{ ...s.dropdownItem, background: bank === b ? '#f0eef9' : 'transparent' }}
                    onClick={() => { setBank(b); setShowBankDropdown(false); setBankSearch(''); }}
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
              <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#27ae60', marginRight: 6 }}>check_circle</span>
              <span style={{ fontSize: 14, fontWeight: 500, color: '#27ae60' }}>Verified: {verifiedName}</span>
            </div>
          )}
        </div>
      </div>

      <div style={s.footer}>
        <button
          style={{ ...s.continueBtn, opacity: canContinue ? 1 : 0.4, pointerEvents: canContinue ? 'auto' : 'none' }}
          onClick={() => navigate('/j1/confirm')}
        >
          Continue
        </button>
        <div style={s.securedRow}>
          <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72', marginRight: 4 }}>lock</span>
          <span style={{ fontSize: 12, color: '#636e72' }}>Secured by ZonePay</span>
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', borderBottom: '1px solid #f0f0f0' },
  backBtn: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' },
  logo: { fontSize: 18, fontWeight: 700, color: '#1a1a4e' },
  stepBar: { display: 'flex', alignItems: 'center', gap: 6, padding: '12px 20px' },
  stepDot: { width: 28, height: 4, borderRadius: 99, background: '#dfe6e9' },
  stepDotActive: { width: 28, height: 4, borderRadius: 99, background: '#6c5ce7' },
  stepText: { fontSize: 11, color: '#636e72', marginLeft: 'auto', fontWeight: 600, letterSpacing: 0.5 },
  body: { flex: 1, padding: '16px 20px 160px' },
  heading: { fontSize: 26, fontWeight: 700, color: '#1a1a4e', margin: '0 0 8px 0', lineHeight: 1.2 },
  subtitle: { fontSize: 14, color: '#636e72', lineHeight: 1.5, margin: '0 0 32px 0' },
  fieldGroup: { marginBottom: 28, position: 'relative' as const },
  fieldLabel: { fontSize: 12, fontWeight: 600, color: '#636e72', letterSpacing: 0.4, marginBottom: 8, display: 'block', textTransform: 'uppercase' as const },
  fieldRow: { display: 'flex', alignItems: 'center', paddingBottom: 8, transition: 'border-color 0.2s' },
  input: { flex: 1, border: 'none', outline: 'none', fontSize: 16, fontWeight: 500, color: '#2d3436', fontFamily: "'DM Sans', sans-serif", background: 'transparent' },
  verifiedBadge: { display: 'flex', alignItems: 'center', marginTop: 8 },
  dropdown: { position: 'absolute' as const, top: '100%', left: 0, right: 0, background: '#fff', border: '1px solid #dfe6e9', borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', zIndex: 50, overflow: 'hidden', marginTop: 4 },
  dropdownSearch: { width: '100%', padding: '12px 16px', border: 'none', borderBottom: '1px solid #f0f0f0', outline: 'none', fontSize: 14, fontFamily: "'DM Sans', sans-serif", color: '#2d3436' },
  dropdownList: { maxHeight: 220, overflowY: 'auto' as const },
  dropdownItem: { padding: '12px 16px', fontSize: 15, color: '#2d3436', cursor: 'pointer', transition: 'background 0.1s' },
  footer: { position: 'fixed' as const, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, background: '#fff', padding: '16px 20px 28px', borderTop: '1px solid #f0f0f0' },
  continueBtn: { width: '100%', padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', transition: 'opacity 0.2s' },
  securedRow: { display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 12 },
};
