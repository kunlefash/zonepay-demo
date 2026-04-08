import React from 'react';
import { useNavigate } from 'react-router-dom';

export function J3VerificationFailed() {
  const navigate = useNavigate();

  return (
    <div style={s.container}>
      <div style={s.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#6c5ce7' }}>face</span>
          <span style={s.logo}>ZonePay</span>
        </div>
        <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#636e72', cursor: 'pointer' }}>help_outline</span>
      </div>

      <div style={s.body}>
        {/* Failed face icon */}
        <div style={s.iconContainer}>
          <div style={s.iconBg}>
            <span className="material-symbols-outlined" style={{ fontSize: 56, color: '#e74c3c' }}>face</span>
          </div>
          <div style={s.xBadge}>
            <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#fff' }}>close</span>
          </div>
        </div>

        <h1 style={s.heading}>Verification Failed</h1>
        <p style={s.desc}>We couldn't verify your biometric. Please try again.</p>

        <button style={s.tryAgainBtn} onClick={() => navigate('/j3/welcome')}>
          Try Again
        </button>
        <button style={s.cancelBtn} onClick={() => navigate('/')}>
          Cancel
        </button>
      </div>

      <div style={s.footer}>
        <div style={s.securedRow}>
          <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72', marginRight: 4 }}>lock</span>
          <span style={s.securedText}>SECURED BY ZONEPAY</span>
        </div>
        <div style={{ display: 'flex', gap: 20, justifyContent: 'center', marginTop: 8 }}>
          <span style={s.linkText}>SUPPORT</span>
          <span style={s.linkText}>PRIVACY POLICY</span>
        </div>
        <p style={s.copyright}>© 2024 ZonePay Inc. Secured by Biometric Auth.</p>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px' },
  logo: { fontSize: 18, fontWeight: 700, color: '#1a1a4e' },
  body: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 28px 40px' },
  iconContainer: { position: 'relative' as const, marginBottom: 28 },
  iconBg: { width: 110, height: 110, borderRadius: '50%', background: '#fdeaea', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  xBadge: { position: 'absolute' as const, bottom: 4, right: 4, width: 24, height: 24, borderRadius: '50%', background: '#636e72', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff' },
  heading: { fontSize: 26, fontWeight: 700, color: '#1a1a4e', margin: '0 0 12px', textAlign: 'center' as const },
  desc: { fontSize: 15, color: '#636e72', textAlign: 'center' as const, lineHeight: 1.5, margin: '0 0 48px', maxWidth: 280 },
  tryAgainBtn: { width: '100%', maxWidth: 340, padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginBottom: 16 },
  cancelBtn: { background: 'none', border: 'none', color: '#636e72', fontSize: 16, fontWeight: 500, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },
  footer: { textAlign: 'center' as const, padding: '20px 28px 28px' },
  securedRow: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
  securedText: { fontSize: 11, fontWeight: 700, color: '#636e72', letterSpacing: 1 },
  linkText: { fontSize: 12, fontWeight: 600, color: '#6c5ce7' },
  copyright: { fontSize: 11, color: '#b2bec3', marginTop: 12 },
};
