import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

type Phase = 'idle' | 'scanning' | 'success';

export function BiometricReg() {
  const navigate = useNavigate();
  const location = useLocation();
  const prefix = location.pathname.startsWith('/j3') ? '/j3' : location.pathname.startsWith('/j2') ? '/j2' : '/j1';
  const [phase, setPhase] = useState<Phase>('idle');

  const nextRoute = prefix === '/j2' ? '/j2/review' : `${prefix}/waiting`;

  const handleRegister = () => {
    setPhase('scanning');
    setTimeout(() => {
      setPhase('success');
      setTimeout(() => navigate(nextRoute), 1200);
    }, 2500);
  };

  return (
    <div style={s.container}>
      {/* Face ID overlay */}
      {phase !== 'idle' && (
        <div style={s.faceIdOverlay}>
          <div style={s.faceIdBox}>
            {phase === 'scanning' && (
              <>
                <div style={s.scanFrame}>
                  <div style={s.scanCornerTL} /><div style={s.scanCornerTR} />
                  <div style={s.scanCornerBL} /><div style={s.scanCornerBR} />
                  <span className="material-symbols-outlined" style={{ fontSize: 64, color: '#6c5ce7', animation: 'pulse 1s ease-in-out infinite' }}>face</span>
                  <style>{`@keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
                    @keyframes scanLine { 0% { top: 10%; } 100% { top: 85%; } }
                    @keyframes checkPop { 0% { transform: scale(0); } 60% { transform: scale(1.2); } 100% { transform: scale(1); } }`}</style>
                  <div style={s.scanLine} />
                </div>
                <p style={s.scanText}>Scanning your face...</p>
                <p style={s.scanSub}>Position your face within the frame</p>
              </>
            )}
            {phase === 'success' && (
              <>
                <div style={s.successCircle}>
                  <span className="material-symbols-outlined" style={{ fontSize: 56, color: '#fff', animation: 'checkPop 0.5s cubic-bezier(0.34,1.56,0.64,1)' }}>check</span>
                </div>
                <p style={{ ...s.scanText, color: '#27ae60' }}>Biometric Registered!</p>
                <p style={s.scanSub}>Redirecting to next step...</p>
              </>
            )}
          </div>
        </div>
      )}

      <div style={s.header}>
        <button style={s.backBtn} onClick={() => navigate('/j1/confirm')}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#2d3436' }}>arrow_back</span>
        </button>
        <span style={s.headerTitle}>Biometric Access</span>
        <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#636e72', cursor: 'pointer' }}>help_outline</span>
      </div>

      {/* Step indicator */}
      <div style={s.stepBar}>
        <div style={s.stepDot} /><div style={s.stepDot} /><div style={s.stepDotActive} /><div style={s.stepDot} />
        <span style={s.stepText}>Step 3 of 4</span>
      </div>

      <div style={s.body}>
        <div style={s.iconCircle}>
          <span className="material-symbols-outlined" style={{ fontSize: 64, color: '#6c5ce7' }}>face</span>
        </div>

        <h1 style={s.heading}>Secure Your Wallet</h1>
        <p style={s.desc}>Register your Face ID to confirm payments quickly and securely.</p>

        <button style={s.registerBtn} onClick={handleRegister}>
          <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#fff', marginRight: 8 }}>face</span>
          Register Face ID
        </button>

        <div style={s.privacyRow}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#636e72', marginRight: 8, flexShrink: 0 }}>lock</span>
          <span style={s.privacyText}>Your Face ID data stays on your device and is never shared with ZonePay.</span>
        </div>
      </div>

      <div style={s.footer}>
        <span style={s.footerText}>SECURED BY ZONEPAY</span>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid #dfe6e9' },
  backBtn: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' },
  headerTitle: { fontSize: 17, fontWeight: 600, color: '#2d3436' },
  stepBar: { display: 'flex', alignItems: 'center', gap: 6, padding: '12px 20px' },
  stepDot: { width: 24, height: 4, borderRadius: 99, background: '#dfe6e9' },
  stepDotActive: { width: 24, height: 4, borderRadius: 99, background: '#6c5ce7' },
  stepText: { fontSize: 11, color: '#636e72', marginLeft: 'auto', fontWeight: 600, letterSpacing: 0.5 },
  body: { flex: 1, padding: '32px 20px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  iconCircle: { width: 120, height: 120, borderRadius: '50%', border: '3px solid rgba(108,92,231,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0eef9', marginBottom: 32 },
  heading: { fontSize: 24, fontWeight: 700, color: '#1a1a4e', margin: '0 0 12px 0', textAlign: 'center' as const },
  desc: { fontSize: 15, color: '#636e72', textAlign: 'center' as const, lineHeight: 1.5, margin: '0 0 36px 0', maxWidth: 300 },
  registerBtn: { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', maxWidth: 340, padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginBottom: 32 },
  privacyRow: { display: 'flex', alignItems: 'flex-start', maxWidth: 320, textAlign: 'center' as const },
  privacyText: { fontSize: 13, color: '#636e72', lineHeight: 1.5 },
  footer: { display: 'flex', justifyContent: 'center', padding: '16px 0 28px', borderTop: '1px solid #dfe6e9' },
  footerText: { fontSize: 11, fontWeight: 700, color: '#636e72', letterSpacing: 1 },
  // Face ID overlay
  faceIdOverlay: { position: 'fixed' as const, inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  faceIdBox: { display: 'flex', flexDirection: 'column' as const, alignItems: 'center', padding: 32 },
  scanFrame: { width: 180, height: 180, borderRadius: 32, position: 'relative' as const, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, overflow: 'hidden' },
  scanCornerTL: { position: 'absolute' as const, top: 0, left: 0, width: 40, height: 40, borderTop: '3px solid #6c5ce7', borderLeft: '3px solid #6c5ce7', borderRadius: '12px 0 0 0' },
  scanCornerTR: { position: 'absolute' as const, top: 0, right: 0, width: 40, height: 40, borderTop: '3px solid #6c5ce7', borderRight: '3px solid #6c5ce7', borderRadius: '0 12px 0 0' },
  scanCornerBL: { position: 'absolute' as const, bottom: 0, left: 0, width: 40, height: 40, borderBottom: '3px solid #6c5ce7', borderLeft: '3px solid #6c5ce7', borderRadius: '0 0 0 12px' },
  scanCornerBR: { position: 'absolute' as const, bottom: 0, right: 0, width: 40, height: 40, borderBottom: '3px solid #6c5ce7', borderRight: '3px solid #6c5ce7', borderRadius: '0 0 12px 0' },
  scanLine: { position: 'absolute' as const, left: 10, right: 10, height: 2, background: 'linear-gradient(90deg, transparent, #6c5ce7, transparent)', animation: 'scanLine 1.5s ease-in-out infinite alternate' },
  scanText: { fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 },
  scanSub: { fontSize: 14, color: 'rgba(255,255,255,0.6)' },
  successCircle: { width: 100, height: 100, borderRadius: '50%', background: '#27ae60', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, boxShadow: '0 0 40px rgba(39,174,96,0.4)' },
};
