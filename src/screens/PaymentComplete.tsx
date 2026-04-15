import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { NibssBanner } from './NibssBanner';

export function PaymentComplete() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isFirstTime = pathname.startsWith('/j1') || pathname.startsWith('/j3') || pathname.startsWith('/j6');
  const [copied, setCopied] = useState(false);

  const handleCopyRef = () => {
    navigator.clipboard?.writeText('TXN-2026-A8F3K');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const prefix = pathname.startsWith('/j1') ? '/j1' : pathname.startsWith('/j3') ? '/j3' : '';

  const handleDone = () => {
    navigate('/dashboard', { replace: true });
  };

  const handleBack = () => navigate(-1);

  return (
    <div style={s.page}>
      <div style={s.wrapper}>
        {/* Header */}
        <div style={s.header}>
          <span className="material-symbols-outlined" style={s.backBtn} onClick={handleBack}>
            arrow_back
          </span>
          <span style={s.headerTitle}>Transaction Result</span>
          <div style={{ width: 32 }} />
        </div>

        {/* Content */}
        <div style={s.content}>
          {/* Success icon */}
          <div style={s.checkWrap}>
            <span className="material-symbols-outlined" style={{ fontSize: 56, color: '#27ae60', fontVariationSettings: "'FILL' 1" }}>
              check_circle
            </span>
          </div>

          <h1 style={s.heading}>Payment Complete</h1>

          <div style={s.amount}>{'\u20A6'}12,400</div>
          <div style={s.merchant}>to Metro Supermarket</div>

          {/* Receipt card */}
          <div style={s.receiptCard}>
            <div style={s.receiptRow}>
              <span style={s.receiptLabel}>Date</span>
              <span style={s.receiptValue}>10 Apr 2026, 14:23</span>
            </div>
            <div style={s.receiptDivider} />
            <div style={s.receiptRow}>
              <span style={s.receiptLabel}>Reference</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={s.receiptValue}>TXN-2026-A8F3K</span>
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: 16, color: '#6c5ce7', cursor: 'pointer' }}
                  onClick={handleCopyRef}
                >
                  {copied ? 'check' : 'content_copy'}
                </span>
              </div>
            </div>
            <div style={s.receiptDivider} />
            <div style={s.receiptRow}>
              <span style={s.receiptLabel}>From</span>
              <span style={s.receiptValue}>Zenith Bank ****5678</span>
            </div>
          </div>

          {/* Info text */}
          {isFirstTime && (
            <p style={s.infoText}>
              Your <strong>ZonePay Wallet</strong> is now active! Future payments will be
              instant — just scan and confirm.
            </p>
          )}

          {/* NIBSS Banner — only for first-time onboarding */}
          {isFirstTime && <NibssBanner visible={true} />}

          <div style={{ flex: 1, minHeight: 24 }} />

          {/* Action buttons */}
          {isFirstTime && prefix ? (
            <>
              <button style={s.btn} onClick={() => navigate(`${prefix}/install-guide`)}>
                Install ZonePay
              </button>
              <div style={{ textAlign: 'center' as const, marginTop: 12 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#636e72', cursor: 'pointer' }} onClick={handleDone}>
                  Skip
                </span>
              </div>
            </>
          ) : (
            <button style={s.btn} onClick={handleDone}>
              Done
            </button>
          )}
        </div>
      </div>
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
  content: {
    background: '#fff',
    borderRadius: '24px 24px 0 0',
    padding: '32px 24px 32px',
    minHeight: 'calc(100vh - 56px)',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
  },
  checkWrap: {
    width: 80,
    height: 80,
    borderRadius: '50%',
    background: '#f0fff4',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: '0 0 16px',
  },
  amount: {
    fontSize: 32,
    fontWeight: 700,
    color: '#1a1a4e',
    marginBottom: 4,
  },
  merchant: {
    fontSize: 14,
    color: '#636e72',
    marginBottom: 24,
  },
  receiptCard: {
    width: '100%',
    background: '#fff',
    borderRadius: 16,
    border: '1px solid #e8e9ed',
    padding: '4px 20px',
    marginBottom: 20,
  },
  receiptRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 0',
  },
  receiptLabel: {
    fontSize: 13,
    color: '#636e72',
  },
  receiptValue: {
    fontSize: 14,
    fontWeight: 600,
    color: '#2d3436',
  },
  receiptDivider: {
    height: 1,
    background: '#f0f0f4',
  },
  infoText: {
    fontSize: 13,
    color: '#636e72',
    textAlign: 'center' as const,
    lineHeight: 1.6,
    margin: '0 0 20px',
    padding: '0 8px',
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
  },
};
