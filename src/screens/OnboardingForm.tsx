import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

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
  { name: 'OPay', code: 'OP', color: '#1DC468' },
  { name: 'Polaris Bank', code: 'PB', color: '#6d28d9' },
  { name: 'Providus Bank', code: 'PR', color: '#b91c1c' },
  { name: 'Stanbic IBTC', code: 'SI', color: '#0052cc' },
  { name: 'Sterling Bank', code: 'SB', color: '#dc2626' },
  { name: 'UBA', code: 'UB', color: '#E30613' },
  { name: 'Union Bank', code: 'UN', color: '#1d4ed8' },
  { name: 'Wema Bank', code: 'WB', color: '#7c2d12' },
  { name: 'Zenith Bank', code: 'ZB', color: '#E2173A' },
];

export function OnboardingForm() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [phone, setPhone] = useState('');
  const [bank, setBank] = useState('');
  const [account, setAccount] = useState('');
  const [verified, setVerified] = useState(false);
  const [showBankDropdown, setShowBankDropdown] = useState(false);
  const [bankSearch, setBankSearch] = useState('');

  const selectedBankObj = BANKS.find(b => b.name === bank);

  const prefix = '/j1';

  const handleAccountChange = (val: string) => {
    setAccount(val);
    setVerified(val.length === 10);
  };

  const handleContinue = () => {
    navigate(`${prefix}/confirm`);
  };

  return (
    <div style={s.page}>
      <div style={s.wrapper}>
        {/* Transaction banner */}
        <div style={s.txBanner}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#fff' }}>
            account_balance_wallet
          </span>
          <span style={s.txText}>{'\u20A6'}12,400 to Metro Supermarket</span>
        </div>

        {/* Form card */}
        <div style={s.card}>
          {/* Step indicator */}
          <div style={s.stepLabel}>Step 1 of 3</div>
          <div style={s.progressTrack}>
            <div style={s.progressFill} />
          </div>

          <h1 style={s.heading}>Create Your ZonePay Wallet</h1>

          {/* Phone */}
          <label style={s.label}>PHONE NUMBER</label>
          <div style={s.phoneRow}>
            <div style={s.flagPrefix}>
              <span style={{ fontSize: 18 }}>{'\uD83C\uDDF3\uD83C\uDDEC'}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: '#1a1a4e' }}>+234</span>
            </div>
            <input
              style={s.phoneInput}
              placeholder="08012345678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
            />
          </div>
          <div style={s.underline} />

          {/* Bank */}
          <label style={s.label}>BANK</label>
          <div style={{ position: 'relative' as const }}>
            <div
              style={s.bankRow}
              onClick={() => setShowBankDropdown(!showBankDropdown)}
            >
              {selectedBankObj ? (
                <>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: selectedBankObj.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ color: '#fff', fontSize: 11, fontWeight: 700 }}>{selectedBankObj.code}</span>
                  </div>
                  <span style={{ flex: 1, fontSize: 15, color: '#2d3436', fontFamily: "'DM Sans', sans-serif" }}>{selectedBankObj.name}</span>
                </>
              ) : (
                <>
                  <span style={{ flex: 1, fontSize: 15, color: '#636e72', fontFamily: "'DM Sans', sans-serif" }}>Select your bank</span>
                </>
              )}
              <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#636e72' }}>
                expand_more
              </span>
            </div>
            {showBankDropdown && (
              <div style={s.dropdownPanel}>
                <input
                  type="text"
                  placeholder="Search banks..."
                  style={s.dropdownSearch}
                  value={bankSearch}
                  onChange={(e) => setBankSearch(e.target.value)}
                  autoFocus
                />
                <div style={s.dropdownList}>
                  {BANKS.filter(b => b.name.toLowerCase().includes(bankSearch.toLowerCase())).map((b) => (
                    <div
                      key={b.name}
                      style={s.dropdownItem}
                      onClick={() => { setBank(b.name); setShowBankDropdown(false); setBankSearch(''); }}
                    >
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: b.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <span style={{ color: '#fff', fontSize: 12, fontWeight: 700 }}>{b.code}</span>
                      </div>
                      <span style={{ fontSize: 14, color: '#2d3436' }}>{b.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div style={s.underline} />

          {/* Account number */}
          <label style={s.label}>ACCOUNT NUMBER</label>
          <input
            style={s.textInput}
            placeholder="2012345678"
            value={account}
            onChange={(e) => handleAccountChange(e.target.value)}
            type="text"
            inputMode="numeric"
          />
          <div style={s.underline} />

          {/* Verified badge */}
          {verified && (
            <div style={s.verifiedBadge}>
              <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#27ae60', fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#27ae60' }}>
                  Verified: AMARA OKAFOR
                </div>
                <div style={{ fontSize: 12, color: '#636e72' }}>
                  {bank} {'\u2022'} {account || '2012345678'}
                </div>
              </div>
            </div>
          )}

          {/* Spacer */}
          <div style={{ flex: 1, minHeight: 40 }} />

          {/* Continue button */}
          <button style={s.btn} onClick={handleContinue}>
            Continue
          </button>

        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: '#f7f8fc',
    fontFamily: "'DM Sans', sans-serif",
    display: 'flex',
    justifyContent: 'center',
  },
  wrapper: { width: '100%', maxWidth: 400 },
  txBanner: {
    background: 'linear-gradient(135deg, #6c5ce7, #5a4bd1)',
    padding: '14px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  txText: { fontSize: 14, fontWeight: 600, color: '#fff' },
  card: {
    background: '#fff',
    borderRadius: '24px 24px 0 0',
    padding: '24px 24px 32px',
    minHeight: 'calc(100vh - 52px)',
    display: 'flex',
    flexDirection: 'column' as const,
  },
  stepLabel: { fontSize: 13, fontWeight: 600, color: '#636e72', marginBottom: 8 },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    background: '#e8e9ed',
    marginBottom: 28,
    overflow: 'hidden',
  },
  progressFill: {
    width: '33%',
    height: '100%',
    borderRadius: 2,
    background: '#6c5ce7',
  },
  heading: {
    fontSize: 24,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: '0 0 28px',
    lineHeight: 1.2,
  },
  label: {
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: 0.5,
    color: '#636e72',
    textTransform: 'uppercase' as const,
    marginBottom: 8,
    display: 'block',
  },
  phoneRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    paddingBottom: 8,
  },
  flagPrefix: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    background: '#f0eef9',
    borderRadius: 8,
    padding: '6px 10px',
    flexShrink: 0,
  },
  phoneInput: {
    flex: 1,
    border: 'none',
    outline: 'none',
    fontSize: 15,
    fontFamily: "'DM Sans', sans-serif",
    color: '#2d3436',
    background: 'transparent',
  },
  underline: {
    height: 2,
    background: '#e8e9ed',
    marginBottom: 20,
  },
  bankRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    paddingBottom: 8,
  },
  dropdownPanel: {
    position: 'absolute' as const,
    top: '100%',
    left: 0,
    right: 0,
    background: '#fff',
    borderRadius: 12,
    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
    zIndex: 10,
    padding: '8px 0',
    marginTop: 4,
  },
  dropdownSearch: {
    width: '100%',
    border: 'none',
    borderBottom: '1px solid #e8e9ed',
    outline: 'none',
    fontSize: 14,
    fontFamily: "'DM Sans', sans-serif",
    color: '#2d3436',
    padding: '10px 14px',
    background: 'transparent',
    boxSizing: 'border-box' as const,
  },
  dropdownList: {
    maxHeight: 200,
    overflowY: 'auto' as const,
  },
  dropdownItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '10px 14px',
    cursor: 'pointer',
  },
  textInput: {
    width: '100%',
    border: 'none',
    outline: 'none',
    fontSize: 15,
    fontFamily: "'DM Sans', sans-serif",
    color: '#2d3436',
    paddingBottom: 8,
    background: 'transparent',
  },
  verifiedBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    background: '#e6f9ed',
    borderRadius: 12,
    padding: '14px 16px',
    marginTop: 4,
  },
  btn: {
    width: '100%',
    padding: 16,
    borderRadius: 12,
    border: 'none',
    background: 'linear-gradient(135deg, #6c5ce7, #5a4bd1)',
    color: '#fff',
    fontSize: 16,
    fontWeight: 600,
    fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer',
    boxShadow: '0 4px 16px rgba(108,92,231,0.3)',
  },
};
