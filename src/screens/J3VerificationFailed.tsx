import React from 'react';
import { useNavigate } from 'react-router-dom';

export function J3VerificationFailed() {
  const navigate = useNavigate();

  return (
    <div style={s.container}>
      {/* Header */}
      <div style={s.header}>
        <button style={s.backBtn} onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#6c5ce7' }}>arrow_back</span>
        </button>
        <h1 style={s.headerTitle}>Verification</h1>
        <div style={{ width: 22 }} />
      </div>

      <div style={s.body}>
        {/* Error icon */}
        <div style={s.iconContainer}>
          <div style={s.iconBg}>
            <span className="material-symbols-outlined" style={{ fontSize: 48, color: '#e74c3c' }}>face</span>
          </div>
          <div style={s.xBadge}>
            <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#fff' }}>close</span>
          </div>
        </div>

        <h1 style={s.heading}>Verification Failed</h1>
        <p style={s.desc}>We couldn't verify your biometric. Please try again.</p>

        {/* Error card */}
        <div style={s.errorCard}>
          <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#e74c3c', marginRight: 10, flexShrink: 0 }}>error</span>
          <div>
            <p style={{ fontSize: 14, fontWeight: 600, color: '#e74c3c', margin: '0 0 4px' }}>Biometric mismatch</p>
            <p style={{ fontSize: 13, color: '#636e72', margin: 0, lineHeight: 1.4 }}>
              The face scan did not match our records. Ensure good lighting and try again.
            </p>
          </div>
        </div>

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
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#f7f8fc' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px 12px', background: '#fff' },
  backBtn: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' },
  headerTitle: { fontSize: 18, fontWeight: 700, color: '#1a1a4e', margin: 0 },
  body: { flex: 1, display: 'flex', flexDirection: 'column' as const, alignItems: 'center', padding: '40px 28px 40px' },
  iconContainer: { position: 'relative' as const, marginBottom: 24 },
  iconBg: { width: 100, height: 100, borderRadius: '50%', background: '#fdeaea', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  xBadge: { position: 'absolute' as const, bottom: 4, right: 4, width: 28, height: 28, borderRadius: '50%', background: '#e74c3c', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid #f7f8fc' },
  heading: { fontSize: 24, fontWeight: 700, color: '#1a1a4e', margin: '0 0 8px', textAlign: 'center' as const },
  desc: { fontSize: 14, color: '#636e72', textAlign: 'center' as const, lineHeight: 1.5, margin: '0 0 28px', maxWidth: 280 },
  errorCard: { display: 'flex', alignItems: 'flex-start', background: '#fff', borderRadius: 16, padding: 16, width: '100%', maxWidth: 340, marginBottom: 32, boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: '1px solid #fdeaea' },
  tryAgainBtn: { width: '100%', maxWidth: 340, padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginBottom: 16 },
  cancelBtn: { background: 'none', border: 'none', color: '#636e72', fontSize: 15, fontWeight: 500, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },
  footer: { textAlign: 'center' as const, padding: '20px 28px 32px' },
  securedRow: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
  securedText: { fontSize: 11, fontWeight: 700, color: '#636e72', letterSpacing: 1 },
};
