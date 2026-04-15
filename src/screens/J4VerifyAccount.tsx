import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function J4VerifyAccount() {
  const navigate = useNavigate();
  const [fadeOut, setFadeOut] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 5000);
    const navTimer = setTimeout(() => navigate('/j4/linked'), 5500);
    return () => { clearTimeout(fadeTimer); clearTimeout(navTimer); };
  }, [navigate]);

  const handleCopy = () => {
    navigator.clipboard?.writeText('5098765432');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ ...s.container, opacity: fadeOut ? 0 : 1, transition: 'opacity 0.5s ease' }}>
      <style>{`
        @keyframes dotBounce {
          0%,80%,100% { opacity: 0.3; transform: scale(0.8); }
          40% { opacity: 1; transform: scale(1.1); }
        }
        .j4v-dots span {
          width: 10px; height: 10px; border-radius: 50%;
          background: #6c5ce7; display: inline-block; margin: 0 4px;
          animation: dotBounce 1.2s ease-in-out infinite;
        }
        .j4v-dots span:nth-child(2) { animation-delay: 0.2s; }
        .j4v-dots span:nth-child(3) { animation-delay: 0.4s; }
      `}</style>

      {/* Header */}
      <div style={s.header}>
        <button style={s.backBtn} onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#6c5ce7' }}>arrow_back</span>
        </button>
        <span style={s.headerTitle}>Verify Account</span>
        <div style={{ width: 22 }} />
      </div>

      <div style={s.body}>
        {/* Heading */}
        <h1 style={s.heading}>Transfer ₦100 to Verify</h1>
        <p style={s.subtitle}>This confirms ownership of your FCMB account</p>

        {/* Purple card */}
        <div style={s.card}>
          <div style={s.cardRow}>
            <span style={s.cardLabel}>ACCOUNT NAME</span>
            <span style={s.cardBank}>9PSB</span>
          </div>
          <span style={s.cardName}>ZonePay Verification</span>

          <div style={{ ...s.cardRow, marginTop: 16 }}>
            <span style={s.cardLabel}>ACCOUNT NUMBER</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <span style={s.accountNumber}>5098765432</span>
            <button style={s.copyBtn} onClick={handleCopy}>
              <span className="material-symbols-outlined" style={{ fontSize: 14, marginRight: 4 }}>content_copy</span>
              {copied ? 'COPIED' : 'COPY'}
            </button>
          </div>

          <div style={s.amountRow}>
            <span style={s.cardLabel}>Expected Amount</span>
            <span style={s.amount}>₦100.00</span>
          </div>
        </div>

        {/* Instruction */}
        <p style={s.instruction}>
          Open your <strong>FCMB app</strong> and transfer exactly <strong>₦100</strong> to this account.
        </p>

        {/* Animated dots */}
        <div style={s.waitingSection}>
          <div className="j4v-dots"><span /><span /><span /></div>
          <p style={s.waitingTitle}>Waiting for your transfer...</p>
          <p style={s.waitingSub}>Usually takes less than 30 seconds</p>
        </div>

        {/* Security note */}
        <div style={s.securityNote}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#636e72', marginRight: 10, flexShrink: 0, marginTop: 1 }}>lock</span>
          <p style={s.securityText}>
            Your ₦100 is a <strong>one-time verification fee</strong> for NPS mandate setup. This ensures your wallet remains secure.
          </p>
        </div>
      </div>

      {/* Cancel */}
      <div style={s.footer}>
        <button style={s.cancelBtn} onClick={() => navigate(-1)}>
          CANCEL
        </button>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#f7f8fc' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px 12px', background: '#fff' },
  backBtn: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' },
  headerTitle: { fontSize: 17, fontWeight: 600, color: '#1a1a4e' },
  body: { flex: 1, padding: '24px 24px 20px' },
  heading: { fontSize: 24, fontWeight: 700, color: '#1a1a4e', margin: '0 0 8px' },
  subtitle: { fontSize: 14, color: '#636e72', lineHeight: 1.5, margin: '0 0 24px' },
  card: { background: '#f0eef9', borderRadius: 16, padding: 20, marginBottom: 24, border: '1.5px solid #d8d4f0' },
  cardRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  cardLabel: { fontSize: 11, fontWeight: 600, color: '#636e72', letterSpacing: 0.6, textTransform: 'uppercase' as const },
  cardBank: { fontSize: 13, fontWeight: 600, color: '#6c5ce7' },
  cardName: { fontSize: 16, fontWeight: 700, color: '#1a1a4e', display: 'block' },
  accountNumber: { fontSize: 28, fontWeight: 700, color: '#1a1a4e', letterSpacing: 2 },
  copyBtn: { display: 'flex', alignItems: 'center', background: 'transparent', color: '#27ae60', border: '1.5px solid #27ae60', borderRadius: 8, padding: '6px 12px', fontSize: 12, fontWeight: 700, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', letterSpacing: 0.5 },
  amountRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #d8d4f0', paddingTop: 12 },
  amount: { fontSize: 18, fontWeight: 700, color: '#1a1a4e' },
  instruction: { fontSize: 14, color: '#2d3436', textAlign: 'center' as const, lineHeight: 1.6, margin: '0 0 28px' },
  waitingSection: { display: 'flex', flexDirection: 'column' as const, alignItems: 'center', gap: 6, marginBottom: 28 },
  waitingTitle: { fontSize: 15, fontWeight: 600, color: '#2d3436', margin: '12px 0 0' },
  waitingSub: { fontSize: 13, color: '#636e72', margin: 0 },
  securityNote: { display: 'flex', alignItems: 'flex-start', background: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e8e9ed' },
  securityText: { fontSize: 13, color: '#636e72', lineHeight: 1.5, margin: 0 },
  footer: { display: 'flex', justifyContent: 'center', padding: '16px 24px 36px' },
  cancelBtn: { background: 'none', border: 'none', color: '#636e72', fontSize: 15, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', letterSpacing: 1 },
};
