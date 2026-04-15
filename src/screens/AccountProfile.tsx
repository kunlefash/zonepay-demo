import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function AccountProfile() {
  const navigate = useNavigate();
  const [copiedWallet, setCopiedWallet] = useState(false);

  const handleCopyWallet = () => {
    navigator.clipboard?.writeText('ZPW-2026-A8F3K');
    setCopiedWallet(true);
    setTimeout(() => setCopiedWallet(false), 2000);
  };

  const navItems = [
    { icon: 'home', label: 'Home', path: '/' },
    { icon: 'tune', label: 'Set Limit', path: '/set-limit' },
    { icon: 'person', label: 'Account', path: '/profile' },
  ];

  const accountInfo = [
    { label: 'Phone Number', value: '+234 801 234 5678' },
    { label: 'Wallet Status', value: 'ACTIVE', badge: true },
    { label: 'Member Since', value: 'April 2026' },
    { label: 'Wallet ID', value: 'ZPW-2026-A8F3K', copyable: true },
  ];

  const linkedAccounts = [
    { bank: 'Zenith Bank', number: '****5678', isDefault: true, code: 'ZB' },
    { bank: 'FCMB', number: '****1234', isDefault: false, code: 'FC' },
  ];

  const supportItems = [
    { label: 'Help Centre', icon: 'help' },
    { label: 'Contact Support', icon: 'support_agent' },
    { label: 'Privacy Policy', icon: 'policy' },
  ];

  return (
    <div style={s.container}>
      {/* Header */}
      <div style={s.header}>
        <h1 style={s.headerTitle}>Account</h1>
        <button style={s.iconBtn}>
          <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#2d3436' }}>notifications</span>
        </button>
      </div>

      <div style={s.body}>
        {/* Profile section */}
        <div style={s.profileSection}>
          <div style={s.avatar}>
            <span style={s.avatarText}>AO</span>
          </div>
          <div>
            <p style={s.profileName}>Amara Okafor</p>
            <p style={s.profilePhone}>+234 801 234 5678</p>
          </div>
        </div>

        {/* Account Information */}
        <div style={s.section}>
          <span style={s.sectionLabel}>ACCOUNT INFORMATION</span>
          <div style={s.card}>
            {accountInfo.map((item, i) => (
              <div key={item.label} style={{ ...s.infoRow, borderBottom: i < accountInfo.length - 1 ? '1px solid #f0f0f0' : 'none' }}>
                <span style={s.infoLabel}>{item.label}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {item.badge ? (
                    <span style={s.activeBadge}>{item.value}</span>
                  ) : (
                    <span style={s.infoValue}>{item.value}</span>
                  )}
                  {item.copyable && (
                    <button style={s.copyBtn} onClick={handleCopyWallet}>
                      <span className="material-symbols-outlined" style={{ fontSize: 16, color: copiedWallet ? '#27ae60' : '#6c5ce7' }}>
                        {copiedWallet ? 'check' : 'content_copy'}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Linked Accounts */}
        <div style={s.section}>
          <span style={s.sectionLabel}>LINKED ACCOUNTS</span>
          <div style={s.card}>
            {linkedAccounts.map((acct, i) => (
              <div key={acct.bank} style={{ ...s.bankRow, borderBottom: i < linkedAccounts.length - 1 ? '1px solid #f0f0f0' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={s.bankIcon}>
                    <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#636e72' }}>account_balance</span>
                  </div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#2d3436', margin: '0 0 2px' }}>{acct.bank}</p>
                    <p style={{ fontSize: 13, color: '#636e72', margin: 0 }}>{acct.number}</p>
                  </div>
                </div>
                {acct.isDefault && (
                  <span style={s.defaultBadge}>DEFAULT</span>
                )}
              </div>
            ))}
          </div>
          <button style={s.addAccountBtn} onClick={() => navigate('/j4/add-account')}>
            <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#6c5ce7', marginRight: 6 }}>add</span>
            Add Another Account
          </button>
        </div>

        {/* Security */}
        <div style={s.section}>
          <span style={s.sectionLabel}>SECURITY</span>
          <div style={s.card}>
            <div style={s.menuRow}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#636e72' }}>face</span>
                <span style={{ fontSize: 14, fontWeight: 500, color: '#2d3436' }}>Authentication</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 13, color: '#27ae60', fontWeight: 500 }}>Active</span>
                <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#636e72' }}>chevron_right</span>
              </div>
            </div>
          </div>
        </div>

        {/* Support */}
        <div style={s.section}>
          <span style={s.sectionLabel}>SUPPORT</span>
          <div style={s.card}>
            {supportItems.map((item, i) => (
              <div key={item.label} style={{ ...s.menuRow, borderBottom: i < supportItems.length - 1 ? '1px solid #f0f0f0' : 'none', cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#636e72' }}>{item.icon}</span>
                  <span style={{ fontSize: 14, fontWeight: 500, color: '#2d3436' }}>{item.label}</span>
                </div>
                <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#636e72' }}>chevron_right</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sign Out */}
        <button style={s.signOutBtn}>
          <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#e74c3c', marginRight: 8 }}>logout</span>
          Sign Out
        </button>
      </div>

      {/* Bottom nav */}
      <div style={s.bottomNav}>
        {navItems.map(item => {
          const active = item.path === '/profile';
          return (
            <button key={item.label} style={s.navItem} onClick={() => navigate(item.path)}>
              {active ? (
                <div style={{ width: 40, height: 40, borderRadius: 12, background: '#6c5ce7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#fff', fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                </div>
              ) : (
                <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#b2bec3' }}>{item.icon}</span>
              )}
              <span style={{ fontSize: 11, fontWeight: 600, color: active ? '#6c5ce7' : '#b2bec3', marginTop: 2 }}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#f7f8fc' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px 12px', background: '#fff' },
  headerTitle: { fontSize: 20, fontWeight: 700, color: '#1a1a4e', margin: 0 },
  iconBtn: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' },
  body: { flex: 1, padding: '16px 24px 100px' },
  profileSection: { display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28 },
  avatar: { width: 56, height: 56, borderRadius: '50%', background: '#1a1a4e', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  avatarText: { fontSize: 20, fontWeight: 700, color: '#fff' },
  profileName: { fontSize: 18, fontWeight: 700, color: '#1a1a4e', margin: '0 0 4px' },
  profilePhone: { fontSize: 14, color: '#636e72', margin: 0 },
  section: { marginBottom: 24 },
  sectionLabel: { fontSize: 11, fontWeight: 700, color: '#636e72', letterSpacing: 1, display: 'block', marginBottom: 10 },
  card: { background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', overflow: 'hidden' },
  infoRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px' },
  infoLabel: { fontSize: 14, color: '#636e72' },
  infoValue: { fontSize: 14, fontWeight: 500, color: '#2d3436' },
  activeBadge: { fontSize: 11, fontWeight: 700, color: '#27ae60', background: '#eafaf1', padding: '3px 10px', borderRadius: 20, letterSpacing: 0.5 },
  copyBtn: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' },
  bankRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px' },
  bankIcon: { width: 36, height: 36, borderRadius: 10, background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  defaultBadge: { fontSize: 11, fontWeight: 700, color: '#27ae60', background: '#eafaf1', padding: '3px 10px', borderRadius: 20, letterSpacing: 0.5 },
  addAccountBtn: { display: 'flex', alignItems: 'center', background: 'none', border: 'none', color: '#6c5ce7', fontSize: 14, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginTop: 12, padding: 0 },
  menuRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px' },
  signOutBtn: { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', padding: '14px 0', background: '#fff', border: '1.5px solid #fdeaea', borderRadius: 12, color: '#e74c3c', fontSize: 15, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginTop: 8 },
  bottomNav: { position: 'fixed' as const, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, background: '#fff', display: 'flex', justifyContent: 'space-around', padding: '10px 0 20px', borderTop: '1px solid #e8e9ed' },
  navItem: { background: 'none', border: 'none', display: 'flex', flexDirection: 'column' as const, alignItems: 'center', cursor: 'pointer', padding: 0 },
};
