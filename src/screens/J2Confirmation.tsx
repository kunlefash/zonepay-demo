import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const s: Record<string, React.CSSProperties> = {
  page: {
    minHeight: '100vh',
    background: '#f7f8fc',
    fontFamily: "'DM Sans', sans-serif",
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '40px 20px 32px',
  },
  checkCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    background: '#27ae60',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: '0 0 24px',
    textAlign: 'center' as const,
  },
  receiptCard: {
    width: '100%',
    background: '#ffffff',
    borderRadius: 16,
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    padding: '24px 20px',
    marginBottom: 20,
  },
  receiptAmount: {
    fontSize: 28,
    fontWeight: 700,
    color: '#1a1a4e',
    textAlign: 'center' as const,
    margin: '0 0 4px',
  },
  receiptTo: {
    fontSize: 14,
    color: '#636e72',
    textAlign: 'center' as const,
    margin: '0 0 20px',
  },
  divider: {
    height: 1,
    background: '#e8e9ed',
    margin: '0 0 16px',
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 0',
  },
  detailLabel: {
    fontSize: 13,
    color: '#636e72',
  },
  detailValue: {
    fontSize: 13,
    fontWeight: 600,
    color: '#2d3436',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  copyBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#6c5ce7',
    padding: 0,
    display: 'flex',
    alignItems: 'center',
  },
  installCard: {
    width: '100%',
    background: '#f0eef9',
    borderRadius: 16,
    padding: '20px',
    marginBottom: 24,
  },
  installHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  installTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: 0,
  },
  installIconBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#6c5ce7',
    padding: 0,
    display: 'flex',
    alignItems: 'center',
  },
  installDesc: {
    fontSize: 12,
    color: '#636e72',
    margin: '0 0 16px',
    lineHeight: '1.4',
  },
  installActions: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  installBtn: {
    padding: '10px 20px',
    borderRadius: 10,
    background: '#6c5ce7',
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
  },
  notNowBtn: {
    fontSize: 13,
    fontWeight: 600,
    color: '#636e72',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  },
  shareBtn: {
    width: '100%',
    padding: 16,
    borderRadius: 12,
    background: 'transparent',
    color: '#6c5ce7',
    fontSize: 16,
    fontWeight: 600,
    border: '2px solid #6c5ce7',
    cursor: 'pointer',
    marginBottom: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  doneBtn: {
    width: '100%',
    padding: 16,
    borderRadius: 12,
    background: '#6c5ce7',
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
  },
  installPwaBtn: {
    width: '100%',
    padding: 16,
    borderRadius: 12,
    background: 'transparent',
    color: '#6c5ce7',
    fontSize: 16,
    fontWeight: 600,
    border: '2px solid #6c5ce7',
    cursor: 'pointer',
    marginTop: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
};

export function J2Confirmation() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const reference = 'TXN-2026-B7K2M';

  const handleCopy = () => {
    navigator.clipboard?.writeText(reference);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={s.page}>
      <div style={s.checkCircle}>
        <span className="material-symbols-outlined" style={{ fontSize: 32, color: '#ffffff' }}>check</span>
      </div>

      <h1 style={s.heading}>Payment Complete</h1>

      <div style={s.receiptCard}>
        <p style={s.receiptAmount}>{'\u20A6'}8,200</p>
        <p style={s.receiptTo}>to Metro Supermarket</p>
        <div style={s.divider} />
        <div style={s.detailRow}>
          <span style={s.detailLabel}>Date</span>
          <span style={s.detailValue}>10 Apr 2026, 14:23</span>
        </div>
        <div style={s.detailRow}>
          <span style={s.detailLabel}>Reference</span>
          <span style={s.detailValue}>
            {reference}
            <button style={s.copyBtn} onClick={handleCopy}>
              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>
                {copied ? 'check' : 'content_copy'}
              </span>
            </button>
          </span>
        </div>
      </div>

      <button style={s.shareBtn}>
        <span className="material-symbols-outlined" style={{ fontSize: 18 }}>share</span>
        Share Receipt
      </button>

      <button style={s.doneBtn} onClick={() => navigate('/')}>
        Done
      </button>

      <button style={s.installPwaBtn} onClick={() => navigate('/j2/install-guide')}>
        <span className="material-symbols-outlined" style={{ fontSize: 18 }}>download</span>
        Install ZonePay
      </button>
    </div>
  );
}

export default J2Confirmation;
