import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type Phase = 'idle' | 'scanning' | 'success';

export function J4SignIn() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>('idle');

  const handleTap = () => {
    setPhase('scanning');
    setTimeout(() => {
      setPhase('success');
      setTimeout(() => navigate('/j4/dashboard'), 1000);
    }, 2000);
  };

  return (
    <div style={s.container}>
      <style>{`
        @keyframes ringPulse { 0%,100% { transform: scale(1); opacity: 0.3; } 50% { transform: scale(1.06); opacity: 0.6; } }
        @keyframes checkPop { 0% { transform: scale(0); } 60% { transform: scale(1.2); } 100% { transform: scale(1); } }
      `}</style>

      {phase !== 'idle' && (
        <div style={s.overlay}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 32 }}>
            {phase === 'scanning' && (
              <>
                <div style={{ width: 180, height: 180, borderRadius: 32, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, width: 40, height: 40, borderTop: '3px solid #6c5ce7', borderLeft: '3px solid #6c5ce7', borderRadius: '12px 0 0 0' }} />
                  <div style={{ position: 'absolute', top: 0, right: 0, width: 40, height: 40, borderTop: '3px solid #6c5ce7', borderRight: '3px solid #6c5ce7', borderRadius: '0 12px 0 0' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, width: 40, height: 40, borderBottom: '3px solid #6c5ce7', borderLeft: '3px solid #6c5ce7', borderRadius: '0 0 0 12px' }} />
                  <div style={{ position: 'absolute', bottom: 0, right: 0, width: 40, height: 40, borderBottom: '3px solid #6c5ce7', borderRight: '3px solid #6c5ce7', borderRadius: '0 0 12px 0' }} />
                  <span className="material-symbols-outlined" style={{ fontSize: 64, color: '#6c5ce7', animation: 'ringPulse 1s ease-in-out infinite' }}>face</span>
                </div>
                <p style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>Verifying identity...</p>
              </>
            )}
            {phase === 'success' && (
              <>
                <div style={{ width: 100, height: 100, borderRadius: '50%', background: '#27ae60', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, boxShadow: '0 0 40px rgba(39,174,96,0.4)', animation: 'checkPop 0.5s cubic-bezier(0.34,1.56,0.64,1)' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 56, color: '#fff' }}>check</span>
                </div>
                <p style={{ fontSize: 18, fontWeight: 700, color: '#27ae60' }}>Welcome back, Adaeze!</p>
              </>
            )}
          </div>
        </div>
      )}

      <div style={s.body}>
        {/* Logo */}
        <div style={s.logoBox}>
          <span className="material-symbols-outlined" style={{ fontSize: 36, color: '#fff', fontVariationSettings: "'FILL' 1" }}>home</span>
        </div>

        <h1 style={s.heading}>Welcome to ZonePay</h1>
        <p style={s.name}>Adaeze Okonkwo</p>

        {/* Fingerprint button */}
        <div style={s.fpSection} onClick={handleTap}>
          <div style={s.ringOuter}>
            <div style={s.ringInner}>
              <div style={s.ringBg}>
                <div style={s.fpButton}>
                  <span className="material-symbols-outlined" style={{ fontSize: 36, color: '#6c5ce7' }}>face</span>
                </div>
              </div>
            </div>
          </div>
          <p style={s.fpHint}>Tap to sign in with Biometric</p>
        </div>

        <button style={s.altBtn}>Use a different account</button>
      </div>

      <div style={s.footer}>
        <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72', marginRight: 4 }}>lock</span>
        <span style={s.footerText}>SECURED BY ZONEPAY</span>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff', alignItems: 'center' },
  body: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '64px 24px 20px' },
  logoBox: { width: 80, height: 80, borderRadius: 12, background: '#6c5ce7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 32, boxShadow: '0 20px 25px -5px rgba(108,92,231,0.2)' },
  heading: { fontSize: 30, fontWeight: 400, color: '#1a1a4e', textAlign: 'center' as const, letterSpacing: -0.75, margin: '0 0 8px' },
  name: { fontSize: 18, color: '#636e72', margin: '0 0 48px' },
  fpSection: { display: 'flex', flexDirection: 'column' as const, alignItems: 'center', cursor: 'pointer', marginBottom: 48 },
  ringOuter: { width: 192, height: 192, borderRadius: '50%', border: '1px solid rgba(108,92,231,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'ringPulse 2s ease-in-out infinite' },
  ringInner: { width: 160, height: 160, borderRadius: '50%', border: '1px solid rgba(108,92,231,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  ringBg: { width: 128, height: 128, borderRadius: '50%', background: 'rgba(240,238,249,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  fpButton: { width: 96, height: 96, borderRadius: '50%', background: '#fff', border: '1px solid #dfe6e9', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)' },
  fpHint: { fontSize: 16, color: '#636e72', marginTop: 24 },
  altBtn: { background: 'none', border: 'none', color: '#6c5ce7', fontSize: 16, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },
  footer: { display: 'flex', alignItems: 'center', padding: '20px 0 32px' },
  footerText: { fontSize: 11, fontWeight: 700, color: '#636e72', letterSpacing: 1 },
  overlay: { position: 'fixed' as const, inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' },
};
