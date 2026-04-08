import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function J2Confirmation() {
  const navigate = useNavigate();
  const [showBanner, setShowBanner] = useState(true);
  const [animIn, setAnimIn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimIn(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ ...s.container, opacity: animIn ? 1 : 0, transition: 'opacity 0.6s ease' }}>
      <style>{`@keyframes checkPop { 0% { transform: scale(0); } 60% { transform: scale(1.15); } 100% { transform: scale(1); } }`}</style>

      {showBanner && (
        <div style={s.pwaBanner}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#6c5ce7', marginRight: 8 }}>install_mobile</span>
          <span style={s.bannerText}>Add ZonePay to your home screen for faster payments</span>
          <button style={s.bannerClose} onClick={() => setShowBanner(false)}>
            <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#636e72' }}>close</span>
          </button>
        </div>
      )}

      <div style={s.header}>
        <button style={s.backBtn} onClick={() => navigate('/')}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#2d3436' }}>arrow_back</span>
        </button>
        <span style={s.headerTitle}>Confirmation</span>
        <div style={{ width: 22 }} />
      </div>

      <div style={s.body}>
        <div style={{ ...s.checkCircle, animation: animIn ? 'checkPop 0.5s cubic-bezier(0.34,1.56,0.64,1)' : 'none' }}>
          <span className="material-symbols-outlined" style={{ fontSize: 40, color: '#fff', fontVariationSettings: "'FILL' 1" }}>check_circle</span>
        </div>

        <h1 style={s.heading}>Payment Complete</h1>

        <div style={s.receipt}>
          <div style={s.receiptAmount}>
            <span style={s.receiptLabel}>AMOUNT</span>
            <h2 style={s.amountText}>₦185,000</h2>
          </div>

          <div style={s.receiptGrid}>
            <div style={s.gridCell}>
              <span style={s.receiptLabel}>MERCHANT</span>
              <span style={s.receiptValue}>SkyWings Airlines</span>
            </div>
            <div style={{ ...s.gridCell, textAlign: 'right' as const }}>
              <span style={s.receiptLabel}>DATE</span>
              <span style={s.receiptValue}>07 Apr 2026, 14:23</span>
            </div>
          </div>
          <div style={s.receiptDivider} />
          <div style={s.receiptGrid}>
            <div style={s.gridCell}>
              <span style={s.receiptLabel}>FUNDING SOURCE</span>
              <span style={s.receiptValue}>GTBank ****4521</span>
            </div>
            <div style={{ ...s.gridCell, textAlign: 'right' as const }}>
              <span style={s.receiptLabel}>REFERENCE</span>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
                <span style={s.receiptValue}>TXN-882...91-TA</span>
                <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72' }}>content_copy</span>
              </div>
            </div>
          </div>
        </div>

        <p style={s.activeText}>Your ZonePay Wallet is active. Future payments will be faster.</p>
      </div>

      <div style={s.footer}>
        <button style={s.doneBtn} onClick={() => navigate('/dashboard')}>Done</button>
        <div style={s.securedRow}>
          <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72', marginRight: 4 }}>verified_user</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#636e72', letterSpacing: 1 }}>SECURED BY ZONEPAY</span>
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff' },
  pwaBanner: { background: '#f0eef9', padding: '10px 16px', display: 'flex', alignItems: 'center' },
  bannerText: { fontSize: 13, color: '#1a1a4e', fontWeight: 500, flex: 1 },
  bannerClose: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', marginLeft: 8 },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid #f0f0f0' },
  backBtn: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' },
  headerTitle: { fontSize: 17, fontWeight: 600, color: '#2d3436' },
  body: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '28px 20px 20px' },
  checkCircle: { width: 72, height: 72, borderRadius: '50%', background: '#27ae60', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, boxShadow: '0 8px 24px rgba(39,174,96,0.25)' },
  heading: { fontSize: 24, fontWeight: 700, color: '#1a1a4e', margin: '0 0 24px 0' },
  receipt: { width: '100%', border: '1px solid #dfe6e9', borderRadius: 12, padding: 20, marginBottom: 20 },
  receiptAmount: { textAlign: 'center' as const, paddingBottom: 16, borderBottom: '1px solid #f0f0f0', marginBottom: 16 },
  receiptLabel: { fontSize: 11, fontWeight: 600, color: '#636e72', letterSpacing: 0.8, display: 'block', marginBottom: 4, textTransform: 'uppercase' as const },
  amountText: { fontSize: 28, fontWeight: 800, color: '#1a1a4e', margin: '4px 0 0' },
  receiptGrid: { display: 'flex', justifyContent: 'space-between', padding: '8px 0' },
  gridCell: {},
  receiptDivider: { height: 1, background: '#f0f0f0' },
  receiptValue: { fontSize: 14, fontWeight: 600, color: '#2d3436' },
  activeText: { fontSize: 14, color: '#636e72', textAlign: 'center' as const, lineHeight: 1.5, maxWidth: 280 },
  footer: { padding: '16px 20px 28px' },
  doneBtn: { width: '100%', padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginBottom: 12 },
  securedRow: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
};
