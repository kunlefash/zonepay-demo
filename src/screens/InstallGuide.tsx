import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export function InstallGuide() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const prefix = pathname.startsWith('/j2') ? '/j2' : pathname.startsWith('/j3') ? '/j3' : '/j1';
  const isSetupFlow = false;

  const handleContinue = () => navigate(prefix === '/j2' ? '/j2/review' : '/dashboard');
  const handleSkip = () => navigate(prefix === '/j2' ? '/j2/review' : '/dashboard');

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

  const steps = isIOS
    ? [
        { icon: 'ios_share', num: 1, text: <>Tap the <strong>Share</strong> button at the bottom of Safari</> },
        { icon: 'add_box', num: 2, text: <>Scroll down and tap <strong>"Add to Home Screen"</strong></> },
        { icon: 'check_circle', num: 3, text: <>Tap <strong>"Add"</strong> to confirm</> },
      ]
    : [
        { icon: 'ios_share', num: 1, text: <>Tap the <strong>Share</strong> button in your browser</> },
        { icon: 'install_mobile', num: 2, text: <>Tap <strong>"Install app"</strong> or <strong>"Add to Home Screen"</strong></> },
        { icon: 'check_circle', num: 3, text: <>Tap <strong>"Install"</strong> to confirm</> },
      ];

  return (
    <div style={s.page}>
      <div style={s.wrapper}>
        <div style={s.header}>
          <span className="material-symbols-outlined" style={s.backBtn} onClick={() => navigate(-1)}>
            arrow_back
          </span>
          <span style={s.headerTitle}>Install ZonePay</span>
          <div style={{ width: 32 }} />
        </div>

        {isSetupFlow && (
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

        <div style={s.content}>
          {isSetupFlow && (
            <>
              <div style={s.stepRow}>
                <span style={s.stepLabel}>Step 2 of 3</span>
                <span style={s.percentLabel}>50% Complete</span>
              </div>
              <div style={s.progressTrack}>
                <div style={{ ...s.progressFill, width: '50%' }} />
              </div>
            </>
          )}

          <div style={s.iconWrap}>
            <span className="material-symbols-outlined" style={{ fontSize: 48, color: '#6c5ce7' }}>
              install_mobile
            </span>
          </div>

          <h1 style={s.heading}>Add ZonePay to Your Home Screen</h1>
          <p style={s.subheading}>
            A quick 3-step guide to download ZonePay wallet on your device for easy access
          </p>

          <div style={s.stepsCard}>
            {steps.map(({ icon, num, text }) => (
              <div key={num} style={s.stepItem}>
                <div style={s.stepNum}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{num}</span>
                </div>
                <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#6c5ce7', flexShrink: 0 }}>
                  {icon}
                </span>
                <span style={s.stepText}>{text}</span>
              </div>
            ))}
          </div>

          <div style={{ flex: 1, minHeight: 24 }} />

          <button style={s.btn} onClick={handleContinue}>
            I've Added It — Continue →
          </button>
          <div style={s.skipLink} onClick={handleSkip}>
            Skip for now
          </div>
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', background: '#f7f8fc', fontFamily: "'DM Sans', sans-serif", display: 'flex', justifyContent: 'center' },
  wrapper: { width: '100%', maxWidth: 400 },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', background: '#fff' },
  backBtn: { fontSize: 22, color: '#6c5ce7', cursor: 'pointer' },
  headerTitle: { fontSize: 16, fontWeight: 700, color: '#1a1a4e' },
  txBanner: { background: 'linear-gradient(135deg, #6c5ce7, #5a4bd1)', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 10 },
  content: { background: '#fff', borderRadius: '24px 24px 0 0', padding: '24px 24px 32px', minHeight: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' as const },
  stepRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  stepLabel: { fontSize: 13, fontWeight: 600, color: '#636e72' },
  percentLabel: { fontSize: 12, fontWeight: 600, color: '#6c5ce7' },
  progressTrack: { height: 4, borderRadius: 2, background: '#e8e9ed', marginBottom: 32, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 2, background: '#6c5ce7' },
  iconWrap: { width: 88, height: 88, borderRadius: '50%', background: '#f0eef9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' },
  heading: { fontSize: 22, fontWeight: 700, color: '#1a1a4e', margin: '0 0 8px', textAlign: 'center' as const },
  subheading: { fontSize: 14, color: '#636e72', textAlign: 'center' as const, margin: '0 0 28px' },
  stepsCard: { background: '#f7f8fc', borderRadius: 16, padding: '8px 16px', display: 'flex', flexDirection: 'column' as const, gap: 0 },
  stepItem: { display: 'flex', alignItems: 'center', gap: 12, padding: '14px 0', borderBottom: '1px solid #e8e9ed' },
  stepNum: { width: 28, height: 28, borderRadius: '50%', background: '#6c5ce7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  stepText: { fontSize: 14, color: '#2d3436', lineHeight: 1.4 },
  btn: { width: '100%', padding: 16, borderRadius: 12, border: 'none', background: 'linear-gradient(135deg, #6c5ce7, #5a4bd1)', color: '#fff', fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', boxShadow: '0 4px 16px rgba(108,92,231,0.3)' },
  skipLink: { textAlign: 'center' as const, fontSize: 14, fontWeight: 600, color: '#6c5ce7', marginTop: 16, cursor: 'pointer' },
};
