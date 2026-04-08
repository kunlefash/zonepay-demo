import React from 'react';
import { useNavigate } from 'react-router-dom';

export function ConfirmDetails() {
  const navigate = useNavigate();

  return (
    <div style={s.overlay}>
      {/* Faded background */}
      <div style={s.backdrop}>
        <div style={s.fakeHeader}>
          <span style={{ color: '#6c5ce7', fontWeight: 700, fontSize: 18 }}>← ZonePay</span>
        </div>
        <div style={{ padding: '24px 20px' }}>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: '#1a1a4e', margin: 0, opacity: 0.4 }}>Connect Your Bank</h1>
          <p style={{ fontSize: 14, color: '#636e72', opacity: 0.3, marginTop: 8 }}>Fill in your account details to continue</p>
        </div>
      </div>

      {/* Centered modal */}
      <div style={s.modalWrapper}>
        <div style={s.modal}>
          <h2 style={s.title}>Confirm Your Details</h2>
          <div style={s.divider} />

          <div style={s.row}>
            <span style={s.label}>PHONE NUMBER</span>
            <span style={s.value}>+234 801 234 5678</span>
          </div>

          <div style={s.row}>
            <span style={s.label}>BANK</span>
            <span style={s.value}>GTBank</span>
          </div>

          <div style={s.row}>
            <span style={s.label}>ACCOUNT NUMBER</span>
            <span style={s.value}>0123456789</span>
          </div>

          <div style={s.pill}>
            <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#27ae60', marginRight: 6 }}>check_circle</span>
            <span style={{ fontSize: 14, fontWeight: 500, color: '#27ae60' }}>Verified: Adaeze Okonkwo</span>
          </div>

          <button style={s.confirmBtn} onClick={() => navigate('/j1/biometric')}>Confirm</button>
          <button style={s.editBtn} onClick={() => navigate(-1)}>Edit</button>
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  overlay: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: 'rgba(30,30,60,0.5)' },
  backdrop: { opacity: 0.5, pointerEvents: 'none' },
  fakeHeader: { display: 'flex', alignItems: 'center', padding: '16px 20px', background: '#fff', borderBottom: '1px solid #dfe6e9' },
  modalWrapper: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 16px' },
  modal: { background: '#fff', borderRadius: 20, padding: '28px 24px 24px', width: '100%', maxWidth: 358, boxShadow: '0 16px 48px rgba(0,0,0,0.2)' },
  title: { fontSize: 22, fontWeight: 700, color: '#1a1a4e', margin: '0 0 16px 0', textAlign: 'center' as const },
  divider: { height: 1, background: '#dfe6e9', marginBottom: 20 },
  row: { marginBottom: 20 },
  label: { fontSize: 11, fontWeight: 600, color: '#636e72', letterSpacing: 0.8, display: 'block', marginBottom: 4, textTransform: 'uppercase' as const },
  value: { fontSize: 16, fontWeight: 500, color: '#2d3436' },
  pill: { display: 'inline-flex', alignItems: 'center', background: '#eafaf1', borderRadius: 20, padding: '8px 16px', marginBottom: 24 },
  confirmBtn: { width: '100%', padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginBottom: 12 },
  editBtn: { width: '100%', padding: '16px 0', background: 'transparent', color: '#6c5ce7', border: '1.5px solid #6c5ce7', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },
};
