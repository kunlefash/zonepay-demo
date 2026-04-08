import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function J4AccountLinked() {
  const navigate = useNavigate();
  const [animIn, setAnimIn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimIn(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={s.overlay}>
      <style>{`@keyframes checkPop { 0% { transform: scale(0); } 60% { transform: scale(1.15); } 100% { transform: scale(1); } }`}</style>

      {/* Faded background — verify account page */}
      <div style={s.backdrop}>
        <div style={s.fakeHeader}>
          <span style={{ color: '#6c5ce7', fontSize: 22 }}>←</span>
          <span style={{ fontWeight: 600, color: '#1a1a4e' }}>Verify Account</span>
        </div>
        <div style={{ padding: '24px 20px' }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1a1a4e', opacity: 0.4 }}>Verify Account Ownership</h1>
          <div style={{ marginTop: 16, border: '1px solid #dfe6e9', borderRadius: 12, padding: 16, opacity: 0.3 }}>
            <p style={{ fontSize: 11, color: '#636e72', marginBottom: 4 }}>ACCOUNT NUMBER</p>
            <p style={{ fontSize: 20, fontWeight: 700, color: '#1a1a4e' }}>7781920435</p>
          </div>
        </div>
      </div>

      {/* Modal */}
      <div style={s.modalWrapper}>
        <div style={{
          ...s.modal,
          opacity: animIn ? 1 : 0,
          transform: animIn ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}>
          <div style={{
            ...s.checkCircle,
            animation: animIn ? 'checkPop 0.5s cubic-bezier(0.34,1.56,0.64,1) 0.2s both' : 'none',
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: 32, color: '#fff', fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          </div>

          <h2 style={s.title}>Account Linked Successfully!</h2>
          <p style={s.desc}>Access Bank ****7829 is now available as a funding source</p>

          <button style={s.dashBtn} onClick={() => navigate('/j4/dashboard')}>
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  overlay: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: 'rgba(30,30,60,0.5)' },
  backdrop: { opacity: 0.4, pointerEvents: 'none' },
  fakeHeader: { display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px', background: '#fff', borderBottom: '1px solid #f0f0f0' },
  modalWrapper: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 20px' },
  modal: { background: '#fff', borderRadius: 20, padding: '36px 28px 28px', width: '100%', maxWidth: 340, textAlign: 'center' as const, boxShadow: '0 16px 48px rgba(0,0,0,0.2)' },
  checkCircle: { width: 60, height: 60, borderRadius: '50%', background: '#27ae60', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: '0 4px 16px rgba(39,174,96,0.25)' },
  title: { fontSize: 22, fontWeight: 700, color: '#1a1a4e', margin: '0 0 12px', lineHeight: 1.3 },
  desc: { fontSize: 15, color: '#636e72', lineHeight: 1.5, margin: '0 0 28px' },
  dashBtn: { width: '100%', padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },
};
