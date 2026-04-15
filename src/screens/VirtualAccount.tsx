import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export function VirtualAccount() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [dots, setDots] = useState('');
  const [copied, setCopied] = useState(false);

  const prefix = pathname.startsWith('/j6')
    ? '/j6'
    : pathname.startsWith('/j2')
    ? '/j2'
    : '/j1';

  // Animated dots
  useEffect(() => {
    const id = setInterval(() => {
      setDots((d) => (d.length >= 3 ? '' : d + '.'));
    }, 500);
    return () => clearInterval(id);
  }, []);

  // Auto-advance after 5s
  useEffect(() => {
    const t = setTimeout(() => navigate(`${prefix}/confirmation`), 5000);
    return () => clearTimeout(t);
  }, [navigate, prefix]);

  const handleCopy = () => {
    navigator.clipboard?.writeText('5012345678');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
          <span style={s.headerTitle}>Transfer Details</span>
          <div style={{ width: 32 }} />
        </div>

        {/* Transaction banner */}
        <div style={s.txBanner}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#fff' }}>
            account_balance_wallet
          </span>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>
              {'\u20A6'}12,450 to Metro Supermarket
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.8)' }}>
              (includes {'\u20A6'}50 one-time setup fee)
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={s.content}>
          <h1 style={s.heading}>Transfer to Complete Setup</h1>

          {/* Details card */}
          <div style={s.card}>
            <div style={s.detailRow}>
              <span style={s.detailLabel}>ACCOUNT NAME</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#6c5ce7' }}>
                  account_balance
                </span>
                <span style={s.detailValue}>Metro Supermarket — ZonePay</span>
              </div>
            </div>

            <div style={s.detailRow}>
              <span style={s.detailLabel}>BANK NAME</span>
              <span style={s.detailValue}>9PSB</span>
            </div>

            <div style={s.detailRow}>
              <span style={s.detailLabel}>ACCOUNT NUMBER</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={s.acctNumber}>5012345678</span>
                <button style={s.copyBtn} onClick={handleCopy}>
                  <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#fff' }}>
                    content_copy
                  </span>
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            <div style={s.detailRow}>
              <span style={s.detailLabel}>Requested Amount</span>
              <span style={{ fontSize: 18, fontWeight: 700, color: '#1a1a4e' }}>
                {'\u20A6'}12,450
              </span>
            </div>
          </div>

          {/* Info text */}
          <div style={s.infoRow}>
            <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#636e72', flexShrink: 0 }}>
              info
            </span>
            <span style={s.infoText}>
              Open your Zenith Bank app and transfer the exact amount to this account.
            </span>
          </div>

          {/* Waiting indicator */}
          <div style={s.waitingBox}>
            <style>{`
              @keyframes waitPulse {
                0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
                40% { opacity: 1; transform: scale(1); }
              }
            `}</style>
            <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: '#6c5ce7',
                    animation: `waitPulse 1.4s infinite`,
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              ))}
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#2d3436' }}>
              Waiting for your transfer{dots}
            </div>
            <div style={{ fontSize: 12, color: '#636e72', marginTop: 2 }}>
              Usually takes less than 30 seconds
            </div>
          </div>

          {/* Trouble link */}
          <div style={s.troubleLink}>
            Having trouble?{' '}
            <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#6c5ce7', verticalAlign: 'middle' }}>
              help
            </span>
          </div>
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
  txBanner: {
    background: 'linear-gradient(135deg, #6c5ce7, #5a4bd1)',
    padding: '14px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  content: {
    background: '#fff',
    borderRadius: '24px 24px 0 0',
    padding: '24px 24px 32px',
    minHeight: 'calc(100vh - 120px)',
  },
  heading: {
    fontSize: 20,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: '0 0 20px',
  },
  card: {
    background: '#fff',
    borderRadius: 16,
    border: '1px solid #e8e9ed',
    padding: '4px 20px',
    marginBottom: 20,
  },
  detailRow: {
    padding: '14px 0',
    borderBottom: '1px solid #f0f0f4',
  },
  detailLabel: {
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: 0.5,
    color: '#636e72',
    textTransform: 'uppercase' as const,
    marginBottom: 4,
    display: 'block',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: 600,
    color: '#2d3436',
  },
  acctNumber: {
    fontSize: 24,
    fontWeight: 700,
    color: '#1a1a4e',
    letterSpacing: 1,
  },
  copyBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    padding: '6px 12px',
    borderRadius: 8,
    border: 'none',
    background: '#27ae60',
    color: '#fff',
    fontSize: 12,
    fontWeight: 600,
    fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer',
  },
  infoRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 24,
  },
  infoText: {
    fontSize: 13,
    color: '#636e72',
    lineHeight: 1.5,
  },
  waitingBox: {
    background: '#f7f8fc',
    borderRadius: 12,
    padding: '20px',
    textAlign: 'center' as const,
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    marginBottom: 20,
  },
  troubleLink: {
    textAlign: 'center' as const,
    fontSize: 14,
    color: '#636e72',
    cursor: 'pointer',
  },
};
