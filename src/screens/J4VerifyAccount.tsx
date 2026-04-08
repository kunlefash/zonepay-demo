import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function J4VerifyAccount() {
  const navigate = useNavigate();
  const [dots, setDots] = useState('');
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 5000);
    const navTimer = setTimeout(() => navigate('/j4/linked'), 6000);
    return () => { clearTimeout(fadeTimer); clearTimeout(navTimer); };
  }, [navigate]);

  useEffect(() => {
    const interval = setInterval(() => setDots(p => p.length >= 3 ? '' : p + '.'), 500);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = () => { navigator.clipboard?.writeText('7781920435'); };

  return (
    <div style={{ ...s.container, opacity: fadeOut ? 0 : 1, transition: 'opacity 0.8s ease' }}>
      <style>{`@keyframes dotBounce { 0%,80%,100% { opacity: 0.3; transform: scale(0.8); } 40% { opacity: 1; transform: scale(1.1); } }
        .j4-dots span { width: 10px; height: 10px; border-radius: 50%; background: #6c5ce7; display: inline-block; margin: 0 4px; animation: dotBounce 1.2s ease-in-out infinite; }
        .j4-dots span:nth-child(2) { animation-delay: 0.2s; } .j4-dots span:nth-child(3) { animation-delay: 0.4s; }`}</style>

      <div style={s.header}>
        <button style={s.backBtn} onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#6c5ce7' }}>arrow_back</span>
        </button>
        <span style={s.headerTitle}>Verify Account</span>
        <div style={{ width: 22 }} />
      </div>

      <div style={s.body}>
        <h1 style={s.heading}>Verify Account Ownership</h1>

        <div style={s.card}>
          <div style={s.cardRow}>
            <span style={s.cardLabel}>ACCOUNT NAME</span>
            <span style={s.cardValue}>ZonePay Account Link</span>
          </div>
          <div style={s.cardDivider} />
          <div style={s.cardRow}>
            <span style={s.cardLabel}>ACCOUNT NUMBER</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ ...s.cardValue, fontSize: 24, letterSpacing: 2 }}>7781920435</span>
              <button style={s.copyBtn} onClick={handleCopy}>
                <span className="material-symbols-outlined" style={{ fontSize: 14, marginRight: 4 }}>content_copy</span>
                COPY
              </button>
            </div>
          </div>
          <div style={s.cardDivider} />
          <div style={s.cardRow}>
            <span style={s.cardLabel}>BANK NAME</span>
            <span style={s.cardValue}>Providus Bank</span>
          </div>
        </div>

        <p style={s.instruction}>Transfer ₦100 from your Access Bank account ending in 7829 to verify ownership</p>
        <p style={s.note}>This is a one-time account linking fee</p>

        <div style={s.waitingSection}>
          <div className="j4-dots"><span /><span /><span /></div>
          <p style={s.waitingText}>Waiting for your transfer{dots}</p>
        </div>
      </div>

      <div style={s.footer}>
        <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72', marginRight: 4 }}>verified_user</span>
        <span style={s.footerText}>SECURED BY ZONEPAY</span>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid #f0f0f0' },
  backBtn: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' },
  headerTitle: { fontSize: 17, fontWeight: 600, color: '#1a1a4e' },
  body: { flex: 1, padding: '24px 20px' },
  heading: { fontSize: 24, fontWeight: 700, color: '#1a1a4e', margin: '0 0 24px' },
  card: { border: '1.5px solid #dfe6e9', borderRadius: 12, padding: 20, marginBottom: 24 },
  cardRow: { padding: '8px 0' },
  cardLabel: { fontSize: 11, fontWeight: 600, color: '#636e72', letterSpacing: 0.8, display: 'block', marginBottom: 4, textTransform: 'uppercase' as const },
  cardValue: { fontSize: 16, fontWeight: 600, color: '#1a1a4e' },
  cardDivider: { height: 1, background: '#f0f0f0', margin: '8px 0' },
  copyBtn: { display: 'flex', alignItems: 'center', background: 'transparent', color: '#27ae60', border: '1.5px solid #27ae60', borderRadius: 6, padding: '4px 10px', fontSize: 11, fontWeight: 700, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', letterSpacing: 0.5 },
  instruction: { fontSize: 15, color: '#2d3436', textAlign: 'center' as const, lineHeight: 1.5, margin: '0 0 8px' },
  note: { fontSize: 13, color: '#636e72', textAlign: 'center' as const, margin: '0 0 32px' },
  waitingSection: { display: 'flex', flexDirection: 'column' as const, alignItems: 'center', gap: 8, background: 'linear-gradient(180deg, rgba(240,238,249,0.5) 0%, rgba(240,238,249,0) 100%)', borderRadius: 16, padding: '24px 20px' },
  waitingText: { fontSize: 15, color: '#6c5ce7', fontStyle: 'italic', fontWeight: 500 },
  footer: { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 0 32px' },
  footerText: { fontSize: 11, fontWeight: 700, color: '#b2bec3', letterSpacing: 1 },
};
