import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

type Phase = 'idle' | 'scanning' | 'success';

export function BiometricReg() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [phase, setPhase] = useState<Phase>('idle');

  const prefix = pathname.startsWith('/j5')
    ? '/j5'
    : pathname.startsWith('/j3')
    ? '/j3'
    : pathname.startsWith('/j2')
    ? '/j2'
    : '/j1';

  const isAuthOnly = prefix === '/j5' || prefix === '/j2';
  const nextPage = prefix === '/j5' ? '/j5/processing' : prefix === '/j3' ? '/j3/waiting' : prefix === '/j2' ? '/j2/processing' : `${prefix}/waiting`;

  const handleSetup = () => {
    setPhase('scanning');
    setTimeout(() => {
      setPhase('success');
      setTimeout(() => navigate(nextPage), 1200);
    }, 2000);
  };

  const handleBack = () => navigate(-1);

  return (
    <div style={s.page}>
      <div style={s.wrapper}>
        {/* Header */}
        <div style={s.header}>
          <span
            className="material-symbols-outlined"
            style={s.backBtn}
            onClick={handleBack}
          >
            arrow_back
          </span>
          <span style={s.headerTitle}>{isAuthOnly ? 'Authenticate' : 'Security Setup'}</span>
          <div style={{ width: 32 }} />
        </div>

        {/* Transaction banner — setup only */}
        {!isAuthOnly && (
          <div style={s.txBanner}>
            <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#fff' }}>
              account_balance_wallet
            </span>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 0.5, color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase' as const }}>
                PENDING TRANSACTION
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>
                {'\u20A6'}12,400 to Metro Supermarket
              </div>
            </div>
          </div>
        )}

        {/* Progress — setup only */}
        <div style={s.content}>
          {!isAuthOnly && (
            <>
              <div style={s.stepRow}>
                <span style={s.stepLabel}>Step 2 of 3</span>
                <span style={s.percentLabel}>66% Complete</span>
              </div>
              <div style={s.progressTrack}>
                <div style={s.progressFill} />
              </div>
            </>
          )}

          <h1 style={s.heading}>{isAuthOnly ? 'Confirm Payment' : 'Secure Your Wallet'}</h1>
          <p style={s.subheading}>{isAuthOnly ? 'Authenticate with Face ID to proceed' : 'Set up Face ID for fast, secure payments'}</p>

          {/* Face ID area */}
          <div style={s.fingerprintArea}>
            <div style={{
              ...s.fingerprintRing,
              borderColor: phase === 'success' ? '#27ae60' : phase === 'scanning' ? '#6c5ce7' : '#e8e9ed',
              boxShadow: phase === 'scanning' ? '0 0 0 8px rgba(108,92,231,0.15)' : phase === 'success' ? '0 0 0 8px rgba(39,174,96,0.15)' : 'none',
            }}>
              <div style={{
                ...s.fingerprintInner,
                background: phase === 'success' ? '#f0fff4' : '#f0eef9',
              }}>
                {phase === 'success' ? (
                  <span className="material-symbols-outlined" style={{ fontSize: 56, color: '#27ae60', fontVariationSettings: "'FILL' 1" }}>
                    check_circle
                  </span>
                ) : (
                  <span className="material-symbols-outlined" style={{ fontSize: 56, color: '#6c5ce7' }}>
                    face
                  </span>
                )}
              </div>
            </div>
            {phase === 'scanning' && <div style={s.scanLabel}>Scanning face...</div>}
            {phase === 'success' && <div style={{ ...s.scanLabel, color: '#27ae60' }}>{isAuthOnly ? 'Authenticated!' : 'Face ID registered!'}</div>}
          </div>

          <div style={{ flex: 1 }} />

          {/* Button */}
          <button
            style={{
              ...s.btn,
              opacity: phase === 'idle' ? 1 : 0.6,
            }}
            onClick={phase === 'idle' ? handleSetup : undefined}
            disabled={phase !== 'idle'}
          >
            {phase === 'idle' ? (isAuthOnly ? 'Authenticate with Face ID' : 'Set Up Face ID \u2192') : phase === 'scanning' ? 'Scanning...' : 'Done!'}
          </button>

          {/* Disclaimer */}
          <div style={s.disclaimer}>
            <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#636e72' }}>
              lock
            </span>
            <span style={s.disclaimerText}>Your biometric data never leaves your device</span>
          </div>
        </div>
      </div>

      {/* Scanning overlay */}
      {phase === 'scanning' && (
        <>
          <style>{`
            @keyframes bioPulse {
              0%, 100% { transform: scale(1); opacity: 0.5; }
              50% { transform: scale(1.3); opacity: 0; }
            }
          `}</style>
        </>
      )}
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
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 20px',
    background: '#fff',
  },
  backBtn: { fontSize: 22, color: '#6c5ce7', cursor: 'pointer' },
  headerTitle: { fontSize: 16, fontWeight: 700, color: '#1a1a4e' },
  txBanner: {
    background: 'linear-gradient(135deg, #6c5ce7, #5a4bd1)',
    padding: '12px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  content: {
    background: '#fff',
    borderRadius: '24px 24px 0 0',
    padding: '24px 24px 32px',
    minHeight: 'calc(100vh - 120px)',
    display: 'flex',
    flexDirection: 'column' as const,
  },
  stepRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  stepLabel: { fontSize: 13, fontWeight: 600, color: '#636e72' },
  percentLabel: { fontSize: 12, fontWeight: 600, color: '#6c5ce7' },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    background: '#e8e9ed',
    marginBottom: 28,
    overflow: 'hidden',
  },
  progressFill: {
    width: '66%',
    height: '100%',
    borderRadius: 2,
    background: '#6c5ce7',
  },
  heading: {
    fontSize: 24,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: '0 0 8px',
    textAlign: 'center' as const,
  },
  subheading: {
    fontSize: 14,
    color: '#636e72',
    textAlign: 'center' as const,
    margin: '0 0 32px',
  },
  fingerprintArea: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: 16,
    marginBottom: 32,
  },
  fingerprintRing: {
    width: 140,
    height: 140,
    borderRadius: '50%',
    border: '3px solid #e8e9ed',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.4s ease',
  },
  fingerprintInner: {
    width: 120,
    height: 120,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.4s ease',
  },
  scanLabel: {
    fontSize: 14,
    fontWeight: 600,
    color: '#6c5ce7',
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
    transition: 'opacity 0.3s',
  },
  disclaimer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 16,
  },
  disclaimerText: {
    fontSize: 12,
    color: '#636e72',
  },
};
