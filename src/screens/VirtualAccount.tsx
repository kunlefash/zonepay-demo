import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export function VirtualAccount() {
  const navigate = useNavigate();
  const location = useLocation();
  const prefix = location.pathname.startsWith('/j3') ? '/j3' : '/j1';
  const [showBanner, setShowBanner] = useState(true);
  const [dots, setDots] = useState('');
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 5000);
    const navTimer = setTimeout(() => navigate(`${prefix}/confirmation`), 6000);
    return () => { clearTimeout(fadeTimer); clearTimeout(navTimer); };
  }, [navigate, prefix]);

  useEffect(() => {
    const interval = setInterval(() => setDots(p => p.length >= 3 ? '' : p + '.'), 500);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = () => {
    navigator.clipboard?.writeText('9928374610');
  };

  return (
    <div style={{ ...s.container, opacity: fadeOut ? 0 : 1, transition: 'opacity 0.8s ease' }}>
      {showBanner && (
        <div style={s.pwaBanner}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#6c5ce7', marginRight: 8, flexShrink: 0 }}>install_mobile</span>
          <span style={s.bannerText}>Add ZonePay to your home screen for faster payments</span>
          <button style={s.bannerClose} onClick={() => setShowBanner(false)}>
            <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#636e72' }}>close</span>
          </button>
        </div>
      )}

      <div style={s.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#6c5ce7' }}>arrow_back</span>
          <span style={s.headerTitle}>ZonePay</span>
        </div>
        {/* No download icon — removed per request */}
        <div style={{ width: 24 }} />
      </div>

      {/* Step indicator */}
      <div style={s.stepBar}>
        <div style={s.stepDot} /><div style={s.stepDot} /><div style={s.stepDot} /><div style={s.stepDotActive} />
        <span style={s.stepText}>Step 4 of 4</span>
      </div>

      <div style={s.body}>
        <p style={s.payLabel}>Pay SkyWings Airlines</p>
        <h1 style={s.amount}>₦185,000</h1>

        <div style={s.card}>
          <div style={s.cardRow}>
            <div>
              <span style={s.cardLabel}>ACCOUNT NUMBER</span>
              <span style={s.cardValue}>9928374610</span>
            </div>
            <button style={s.copyBtn} onClick={handleCopy}>
              <span className="material-symbols-outlined" style={{ fontSize: 14, marginRight: 4 }}>content_copy</span>
              COPY
            </button>
          </div>
          <div style={s.cardDivider} />
          <div>
            <span style={s.cardLabel}>BANK NAME</span>
            <span style={s.cardValue}>Providus Bank</span>
          </div>
        </div>

        <p style={s.instruction}>Transfer ₦185,000 from your GTBank app to complete setup and pay SkyWings Airlines</p>

        <div style={s.dotsContainer}>
          <div style={s.dotAnim}><span /><span /><span /></div>
          <style>{`
            @keyframes dotBounce { 0%,80%,100% { opacity: 0.3; transform: scale(0.8); } 40% { opacity: 1; transform: scale(1.1); } }
            .anim-dot span { width: 10px; height: 10px; border-radius: 50%; background: #27ae60; display: inline-block; margin: 0 4px; animation: dotBounce 1.2s ease-in-out infinite; }
            .anim-dot span:nth-child(2) { animation-delay: 0.2s; }
            .anim-dot span:nth-child(3) { animation-delay: 0.4s; }
          `}</style>
        </div>
        <p style={s.waitingText}>Waiting for your transfer{dots}</p>

        <button style={s.troubleLink}>Having trouble?</button>
      </div>

    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff' },
  pwaBanner: { background: '#f0eef9', padding: '10px 16px', display: 'flex', alignItems: 'center' },
  bannerText: { fontSize: 13, color: '#1a1a4e', fontWeight: 500, flex: 1 },
  bannerClose: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', marginLeft: 8 },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid #dfe6e9' },
  headerTitle: { fontSize: 18, fontWeight: 700, color: '#1a1a4e' },
  stepBar: { display: 'flex', alignItems: 'center', gap: 6, padding: '12px 20px' },
  stepDot: { width: 24, height: 4, borderRadius: 99, background: '#dfe6e9' },
  stepDotActive: { width: 24, height: 4, borderRadius: 99, background: '#6c5ce7' },
  stepText: { fontSize: 11, color: '#636e72', marginLeft: 'auto', fontWeight: 600, letterSpacing: 0.5 },
  body: { flex: 1, padding: '20px 20px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  payLabel: { fontSize: 14, color: '#636e72', margin: '0 0 4px 0' },
  amount: { fontSize: 32, fontWeight: 700, color: '#1a1a4e', margin: '0 0 24px 0' },
  card: { width: '100%', border: '1px solid #dfe6e9', borderRadius: 12, padding: 20, marginBottom: 20 },
  cardRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  cardLabel: { fontSize: 11, fontWeight: 600, color: '#636e72', letterSpacing: 0.8, display: 'block', marginBottom: 4, textTransform: 'uppercase' as const },
  cardValue: { fontSize: 18, fontWeight: 600, color: '#2d3436', display: 'block' },
  copyBtn: { display: 'flex', alignItems: 'center', background: 'transparent', color: '#27ae60', border: '1.5px solid #27ae60', borderRadius: 6, padding: '6px 12px', fontSize: 12, fontWeight: 700, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', letterSpacing: 0.5 },
  cardDivider: { height: 1, background: '#dfe6e9', margin: '16px 0' },
  instruction: { fontSize: 14, color: '#636e72', textAlign: 'center' as const, lineHeight: 1.6, margin: '0 0 24px 0', maxWidth: 340 },
  dotsContainer: { marginBottom: 8 },
  dotAnim: {},
  waitingText: { fontSize: 15, color: '#27ae60', fontStyle: 'italic', fontWeight: 500, marginBottom: 24 },
  troubleLink: { background: 'none', border: 'none', color: '#6c5ce7', fontSize: 14, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },
};
