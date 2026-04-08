import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function J2PhoneEntry() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const isValid = phone.replace(/\s/g, '').length >= 10;

  return (
    <div style={s.container}>
      <div style={s.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#6c5ce7' }}>account_balance_wallet</span>
          <span style={s.logo}>ZonePay</span>
        </div>
        <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#636e72', cursor: 'pointer' }}>help_outline</span>
      </div>

      <div style={s.body}>
        <div style={s.avatarCircle}>
          <span className="material-symbols-outlined" style={{ fontSize: 48, color: '#fff' }}>person</span>
        </div>

        <h1 style={s.heading}>Welcome Back</h1>
        <p style={s.sub}>Enter your phone number to continue</p>

        <div style={s.phoneField}>
          <span style={{ fontSize: 18, marginRight: 8 }}>🇳🇬</span>
          <span style={s.countryCode}>+234</span>
          <input
            type="tel"
            placeholder="800 000 0000"
            value={phone}
            onChange={e => setPhone(e.target.value.replace(/[^0-9\s]/g, '').slice(0, 13))}
            style={s.input}
          />
        </div>
        <div style={{ height: 2, background: isValid ? '#6c5ce7' : '#6c5ce7', borderRadius: 1, opacity: phone ? 1 : 0.3 }} />

        <button
          style={{ ...s.continueBtn, opacity: isValid ? 1 : 0.5, pointerEvents: isValid ? 'auto' : 'none' }}
          onClick={() => navigate('/j2/biometric')}
        >
          Continue
        </button>
      </div>

      <div style={s.footer}>
        <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72', marginRight: 4 }}>verified_user</span>
        <span style={s.footerText}>SECURED BY ZONEPAY</span>
      </div>

      <div style={s.bottomNav}>
        {[{ icon: 'home', label: 'HOME', active: true }, { icon: 'tune', label: 'SET LIMIT', active: false }, { icon: 'person', label: 'PROFILE', active: false }].map((t, i) => (
          <div key={i} style={{ ...s.navItem, cursor: 'pointer' }} onClick={i === 0 ? () => navigate('/dashboard') : undefined}>
            <span className="material-symbols-outlined" style={{ fontSize: 24, color: t.active ? '#4f46e5' : '#94a3b8', fontVariationSettings: t.active ? "'FILL' 1" : undefined }}>{t.icon}</span>
            <span style={{ fontSize: 10, color: t.active ? '#4f46e5' : '#94a3b8', fontWeight: 600, letterSpacing: 1 }}>{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px' },
  logo: { fontSize: 18, fontWeight: 700, color: '#1a1a4e' },
  body: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 28px 120px' },
  avatarCircle: { width: 96, height: 96, borderRadius: '50%', background: '#6c5ce7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  heading: { fontSize: 26, fontWeight: 700, color: '#1a1a4e', margin: '0 0 8px 0' },
  sub: { fontSize: 15, color: '#636e72', margin: '0 0 40px 0' },
  phoneField: { display: 'flex', alignItems: 'center', width: '100%', paddingBottom: 8 },
  countryCode: { fontSize: 16, fontWeight: 600, color: '#1a1a4e', marginRight: 8 },
  input: { flex: 1, border: 'none', outline: 'none', fontSize: 18, color: '#1a1a4e', fontFamily: "'DM Sans', sans-serif", background: 'transparent', letterSpacing: 1 },
  continueBtn: { width: '100%', padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginTop: 32, transition: 'opacity 0.2s' },
  footer: { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px 0 80px' },
  footerText: { fontSize: 11, fontWeight: 700, color: '#636e72', letterSpacing: 1 },
  bottomNav: { position: 'fixed' as const, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '10px 0 20px', background: '#fff', borderTop: '1px solid #f0f0f0' },
  navItem: { display: 'flex', flexDirection: 'column' as const, alignItems: 'center', gap: 2 },
};
