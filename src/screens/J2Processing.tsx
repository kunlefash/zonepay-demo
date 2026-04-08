import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export function J2Processing() {
  const navigate = useNavigate();
  const location = useLocation();
  const prefix = location.pathname.startsWith('/j4-pay') ? '/j4-pay' : '/j2';
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 4000);
    const navTimer = setTimeout(() => navigate(`${prefix}/confirmation`), 4800);
    return () => { clearTimeout(fadeTimer); clearTimeout(navTimer); };
  }, [navigate, prefix]);

  return (
    <div style={{ ...s.container, opacity: fadeOut ? 0 : 1, transition: 'opacity 0.7s ease' }}>
      <style>{`
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes fadeInUp { 0% { opacity: 0; transform: translateY(12px); } 100% { opacity: 1; transform: translateY(0); } }
      `}</style>

      <div style={s.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#6c5ce7' }}>radio_button_checked</span>
          <span style={s.logo}>ZonePay</span>
        </div>
        <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#636e72', cursor: 'pointer' }}>help_outline</span>
      </div>

      <div style={s.body}>
        {/* Spinner */}
        <div style={s.spinnerOuter}>
          <div style={s.spinnerTrack}>
            <div style={s.spinnerArc} />
          </div>
          <div style={s.shieldIcon}>
            <span className="material-symbols-outlined" style={{ fontSize: 28, color: '#6c5ce7', opacity: 0.6 }}>shield</span>
          </div>
        </div>

        <h1 style={s.heading}>Processing your payment...</h1>
        <p style={s.sub}>Please wait while we complete your transaction</p>

        {/* Status Card */}
        <div style={s.statusCard}>
          <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#27ae60', marginRight: 12, fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          <div>
            <span style={s.statusLabel}>STATUS</span>
            <p style={s.statusValue}>Validating Biometrics</p>
          </div>
        </div>
      </div>

      <div style={s.footer}>
        <div style={s.secureRow}>
          <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72', marginRight: 4 }}>lock</span>
          <span style={s.secureText}>SECURE ENCRYPTED TRANSACTION</span>
        </div>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 8 }}>
          <span style={s.linkText}>TERMS</span>
          <span style={s.linkText}>PRIVACY</span>
        </div>
        <div style={s.progressBar}>
          <div style={s.progressFill} />
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px' },
  logo: { fontSize: 18, fontWeight: 700, color: '#1a1a4e' },
  body: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 28px 60px' },
  spinnerOuter: { position: 'relative' as const, width: 100, height: 100, marginBottom: 32 },
  spinnerTrack: { width: 100, height: 100, borderRadius: '50%', border: '3px solid #f0eef9', position: 'relative' as const },
  spinnerArc: { position: 'absolute' as const, inset: -3, borderRadius: '50%', border: '3px solid transparent', borderTopColor: '#6c5ce7', animation: 'spin 1.2s linear infinite' },
  shieldIcon: { position: 'absolute' as const, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' },
  heading: { fontSize: 24, fontWeight: 700, color: '#1a1a4e', textAlign: 'center' as const, margin: '0 0 8px', lineHeight: 1.3 },
  sub: { fontSize: 15, color: '#636e72', textAlign: 'center' as const, margin: '0 0 40px' },
  statusCard: { display: 'flex', alignItems: 'center', background: '#f8f9fa', borderRadius: 12, padding: '16px 20px', width: '100%', animation: 'fadeInUp 0.5s ease' },
  statusLabel: { fontSize: 10, fontWeight: 700, color: '#636e72', letterSpacing: 1, display: 'block' },
  statusValue: { fontSize: 15, fontWeight: 600, color: '#1a1a4e', margin: '2px 0 0' },
  footer: { padding: '20px 28px 32px', textAlign: 'center' as const },
  secureRow: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
  secureText: { fontSize: 10, fontWeight: 700, color: '#636e72', letterSpacing: 1 },
  linkText: { fontSize: 12, fontWeight: 600, color: '#636e72', letterSpacing: 0.5 },
  progressBar: { height: 3, background: '#f0eef9', borderRadius: 2, marginTop: 16, overflow: 'hidden' },
  progressFill: { height: '100%', width: '60%', background: '#6c5ce7', borderRadius: 2, transition: 'width 3s ease' },
};
