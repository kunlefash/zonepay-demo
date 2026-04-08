import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function PaymentComplete() {
  const navigate = useNavigate();
  const [animIn, setAnimIn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimIn(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ ...s.container, opacity: animIn ? 1 : 0, transition: 'opacity 0.6s ease' }}>
      <style>{`@keyframes checkPop { 0% { transform: scale(0); } 60% { transform: scale(1.15); } 100% { transform: scale(1); } }`}</style>

      <div style={s.header}>
        <div style={{ width: 24 }} />
        <span style={s.headerTitle}>Confirmation</span>
        <div style={{ width: 24 }} />
      </div>

      <div style={s.body}>
        <div style={{ ...s.checkCircle, animation: animIn ? 'checkPop 0.5s cubic-bezier(0.34,1.56,0.64,1)' : 'none' }}>
          <span className="material-symbols-outlined" style={{ fontSize: 48, color: '#fff' }}>check</span>
        </div>

        <h1 style={s.heading}>Payment Complete</h1>

        <div style={s.receipt}>
          <div style={{ textAlign: 'center' as const, paddingBottom: 16, borderBottom: '1px dashed #dfe6e9', marginBottom: 16 }}>
            <span style={s.receiptLabel}>AMOUNT</span>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: '#1a1a4e', margin: '6px 0 0' }}>₦185,000</h2>
          </div>
          {[
            ['MERCHANT', 'SkyWings Airlines'],
            ['DATE', '07 Apr 2026, 14:23'],
            ['FUNDING SOURCE', 'GTBank ****4521'],
            ['REFERENCE', 'TXN-882..91-TA'],
          ].map(([label, value], i) => (
            <div key={i} style={{ ...s.receiptRow, borderTop: i > 0 ? '1px solid #f0f0f0' : 'none' }}>
              <span style={s.receiptLabel}>{label}</span>
              <span style={s.receiptValue}>
                {label === 'FUNDING SOURCE' && <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#636e72', marginRight: 4, verticalAlign: 'middle' }}>account_balance</span>}
                {value}
              </span>
            </div>
          ))}
        </div>

        <div style={s.linkedRow}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#27ae60', marginRight: 6 }}>check_circle</span>
          <span style={{ fontSize: 14, color: '#27ae60', fontWeight: 500, lineHeight: 1.5 }}>Your GTBank account is now linked for future payments.</span>
        </div>

        <button style={s.shareBtn}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#6c5ce7', marginRight: 8 }}>share</span>
          Share Receipt
        </button>

        <button style={s.doneBtn} onClick={() => navigate('/dashboard')}>Done</button>
      </div>

      <div style={s.footer}>
        <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72', marginRight: 4 }}>lock</span>
        <span style={s.footerText}>SECURED BY ZONEPAY</span>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid #dfe6e9' },
  headerTitle: { fontSize: 17, fontWeight: 600, color: '#2d3436' },
  body: { flex: 1, padding: '28px 20px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  checkCircle: { width: 80, height: 80, borderRadius: '50%', background: '#27ae60', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, boxShadow: '0 8px 24px rgba(39,174,96,0.25)' },
  heading: { fontSize: 24, fontWeight: 700, color: '#1a1a4e', margin: '0 0 24px 0' },
  receipt: { width: '100%', background: '#f8f9fa', borderRadius: 12, padding: 20, marginBottom: 16 },
  receiptRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0' },
  receiptLabel: { fontSize: 11, fontWeight: 600, color: '#636e72', letterSpacing: 0.8, textTransform: 'uppercase' as const },
  receiptValue: { fontSize: 14, fontWeight: 600, color: '#2d3436' },
  linkedRow: { display: 'flex', alignItems: 'flex-start', marginBottom: 24 },
  shareBtn: { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', padding: '14px 0', background: 'transparent', color: '#6c5ce7', border: '1.5px solid #dfe6e9', borderRadius: 12, fontSize: 15, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginBottom: 12 },
  doneBtn: { width: '100%', padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },
  footer: { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px 0 28px', borderTop: '1px solid #f0f0f0' },
  footerText: { fontSize: 11, fontWeight: 700, color: '#636e72', letterSpacing: 1 },
};
