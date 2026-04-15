import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const TX_DATA: Record<
  string,
  {
    merchant: string;
    amount: string;
    date: string;
    source: string;
    ref: string;
    status: 'SUCCESSFUL' | 'PENDING' | 'FAILED';
    type: string;
    fee?: string;
    reason?: string;
    statusNote?: string;
  }
> = {
  'metro-1': {
    merchant: 'Metro Supermarket',
    amount: '₦12,400.00',
    date: '10 Apr 2026, 14:23',
    source: 'Zenith Bank ****5678',
    ref: 'TXN-2026-A8F3K',
    status: 'SUCCESSFUL',
    type: 'QR Payment',
    fee: '₦35.00 (included)',
  },
  'metro-2': {
    merchant: 'Metro Supermarket',
    amount: '₦8,200.00',
    date: '13 Apr 2026, 14:23',
    source: 'Zenith Bank ****5678',
    ref: 'TXN-2026-B9G4L',
    status: 'SUCCESSFUL',
    type: 'QR Payment',
    fee: '₦35.00 (included)',
  },
  'lekki-1': {
    merchant: 'Lekki Pharmacy',
    amount: '₦4,800.00',
    date: '9 Apr 2026, 11:05',
    source: 'Zenith Bank ****5678',
    ref: 'TXN-2026-P5J3N',
    status: 'PENDING',
    type: 'QR Payment',
    statusNote: 'Confirming with Zenith Bank...',
  },
  'travelbot-1': {
    merchant: 'TravelBot',
    amount: '₦185,000.00',
    date: '5 Apr 2026, 16:40',
    source: 'Zenith Bank ****5678',
    ref: 'TXN-2026-C7H5M',
    status: 'SUCCESSFUL',
    type: 'QR Payment',
    fee: '₦35.00 (included)',
  },
  'kola-1': {
    merchant: 'Kola Pharmacy',
    amount: '₦2,300.00',
    date: '8 Apr 2026, 08:22',
    source: 'Zenith Bank ****5678',
    ref: 'TXN-2026-F2K8M',
    status: 'FAILED',
    type: 'QR Payment',
    reason: 'Bank declined — insufficient funds',
  },
};

export function TransactionDetail() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const txId = params.get('id') || 'metro-1';
  const tx = TX_DATA[txId] || TX_DATA['metro-1'];

  if (tx.status === 'PENDING') {
    return <PendingView tx={tx} navigate={navigate} />;
  }
  if (tx.status === 'FAILED') {
    return <FailedView tx={tx} navigate={navigate} />;
  }
  return <SuccessView tx={tx} navigate={navigate} />;
}

/* ────────────────────────────────── SUCCESS ────────────────────────────────── */

function SuccessView({
  tx,
  navigate,
}: {
  tx: (typeof TX_DATA)[string];
  navigate: ReturnType<typeof useNavigate>;
}) {
  return (
    <div style={s.container}>
      {/* Header */}
      <div style={s.header}>
        <button style={s.backBtn} onClick={() => navigate(-1)}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 22, color: '#6c5ce7' }}
          >
            arrow_back
          </span>
        </button>
        <span style={s.headerTitle}>Transaction Details</span>
        <div style={{ width: 22 }} />
      </div>

      <div style={s.body}>
        {/* Status badge */}
        <div style={{ ...s.statusPill, background: '#eafaf1' }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#27ae60', letterSpacing: 0.5 }}>
            TRANSFER SUCCESSFUL
          </span>
        </div>

        {/* Green check */}
        <div style={s.successCircle}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 40, color: '#ffffff', fontVariationSettings: "'FILL' 1" }}
          >
            check
          </span>
        </div>

        <h2 style={s.merchantName}>{tx.merchant}</h2>
        <h1 style={s.amount}>₦{tx.amount.replace('₦', '')}</h1>

        {/* Detail card */}
        <div style={s.detailCard}>
          <DetailRow label="DATE" value={tx.date} />
          <DetailRow label="REFERENCE" value={tx.ref} copyable />
          <DetailRow label="FROM" value={tx.source} bankIcon />
          <DetailRow label="TYPE" value={tx.type} typeIcon />
          {tx.fee && <DetailRow label="FEE" value={tx.fee} />}
        </div>

        {/* Share button */}
        <button style={s.primaryBtn} onClick={() => {}}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 18, color: '#fff', marginRight: 8 }}
          >
            share
          </span>
          Share Receipt
        </button>
        <button style={s.linkBtn} onClick={() => navigate(-1)}>
          Done
        </button>
      </div>
    </div>
  );
}

/* ────────────────────────────────── FAILED ─────────────────────────────────── */

function FailedView({
  tx,
  navigate,
}: {
  tx: (typeof TX_DATA)[string];
  navigate: ReturnType<typeof useNavigate>;
}) {
  return (
    <div style={s.container}>
      {/* Header */}
      <div style={s.header}>
        <button style={s.backBtn} onClick={() => navigate(-1)}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 22, color: '#6c5ce7' }}
          >
            arrow_back
          </span>
        </button>
        <span style={s.headerTitle}>Transaction Detail</span>
        <span
          className="material-symbols-outlined"
          style={{ fontSize: 22, color: '#636e72', cursor: 'pointer' }}
        >
          info
        </span>
      </div>

      <div style={s.body}>
        {/* Status badge */}
        <div style={{ ...s.statusPill, background: '#fdeaea' }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#e74c3c', letterSpacing: 0.5 }}>
            Transaction Failed
          </span>
        </div>

        {/* Red X */}
        <div style={s.failedCircle}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 36, color: '#ffffff', fontVariationSettings: "'FILL' 1" }}
          >
            close
          </span>
        </div>

        <h2 style={s.merchantName}>{tx.merchant}</h2>
        <h1 style={s.amount}>₦{tx.amount.replace('₦', '')}</h1>

        {/* Warning banner */}
        <div style={s.warningBanner}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 20, color: '#f39c12', flexShrink: 0, marginTop: 2 }}
          >
            info
          </span>
          <div>
            <p style={s.warningTitle}>Your account was not charged</p>
            <p style={s.warningText}>
              The payment could not be completed. No money left your account.
            </p>
          </div>
        </div>

        {/* Detail card */}
        <div style={s.detailCard}>
          <DetailRow label="DATE" value={tx.date} />
          <DetailRow label="REFERENCE" value={tx.ref} />
          <DetailRow label="FROM" value={tx.source} bankIcon />
          <DetailRow
            label="REASON"
            value={tx.reason || ''}
            valueColor="#e74c3c"
          />
          <DetailRow label="TYPE" value={tx.type} />
        </div>

        <button style={s.primaryBtn} onClick={() => navigate(-1)}>
          Retry Payment
        </button>
        <button style={s.linkBtn} onClick={() => navigate('/dashboard')}>
          Close
        </button>
      </div>
    </div>
  );
}

/* ────────────────────────────────── PENDING ────────────────────────────────── */

function PendingView({
  tx,
  navigate,
}: {
  tx: (typeof TX_DATA)[string];
  navigate: ReturnType<typeof useNavigate>;
}) {
  return (
    <div style={s.container}>
      {/* Header */}
      <div style={s.header}>
        <button style={s.backBtn} onClick={() => navigate(-1)}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 22, color: '#6c5ce7' }}
          >
            arrow_back
          </span>
        </button>
        <span style={s.headerTitle}>Transaction Details</span>
        <div style={{ width: 22 }} />
      </div>

      <div style={s.body}>
        {/* Status badge */}
        <div style={{ ...s.statusPill, background: '#fef9e7' }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#f39c12', letterSpacing: 0.5 }}>
            Transaction Pending
          </span>
        </div>

        {/* Orange clock */}
        <div style={s.pendingCircle}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 36, color: '#ffffff', fontVariationSettings: "'FILL' 1" }}
          >
            schedule
          </span>
        </div>

        <h2 style={s.merchantName}>{tx.merchant}</h2>
        <h1 style={s.amount}>₦{tx.amount.replace('₦', '')}</h1>

        {/* Warning banner */}
        <div style={{ ...s.warningBanner, borderLeftColor: '#f39c12' }}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 20, color: '#f39c12', flexShrink: 0, marginTop: 2 }}
          >
            info
          </span>
          <div>
            <p style={s.warningTitle}>We're confirming your payment</p>
            <p style={s.warningText}>
              This is taking longer than usual. We're checking with Zenith Bank. Your account will
              only be charged if the payment is confirmed.
            </p>
          </div>
        </div>

        {/* Detail card */}
        <div style={s.detailCard}>
          <DetailRow label="DATE" value={tx.date} />
          <DetailRow label="REFERENCE" value={tx.ref} copyable />
          <DetailRow label="FROM" value={tx.source} bankIcon />
          <DetailRow
            label="STATUS"
            value={tx.statusNote || 'Confirming...'}
            valueColor="#f39c12"
          />
          <DetailRow label="TYPE" value={tx.type} />
        </div>

        <button
          style={{ ...s.primaryBtn, background: '#f39c12' }}
          onClick={() => {}}
        >
          Check Status
        </button>
        <p style={s.pendingDisclaimer}>
          We'll notify you when resolved. Do NOT retry this payment.
        </p>
        <button style={s.linkBtn} onClick={() => navigate('/dashboard')}>
          Close
        </button>
      </div>
    </div>
  );
}

/* ────────────────────────────────── DETAIL ROW ─────────────────────────────── */

function DetailRow({
  label,
  value,
  copyable,
  bankIcon,
  typeIcon,
  valueColor,
}: {
  label: string;
  value: string;
  copyable?: boolean;
  bankIcon?: boolean;
  typeIcon?: boolean;
  valueColor?: string;
}) {
  return (
    <div style={s.detailRow}>
      <span style={s.detailLabel}>{label}</span>
      <div style={s.detailValueRow}>
        {bankIcon && (
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 16, color: '#636e72', marginRight: 6 }}
          >
            account_balance
          </span>
        )}
        {typeIcon && (
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 16, color: '#636e72', marginRight: 6 }}
          >
            qr_code_2
          </span>
        )}
        <span style={{ ...s.detailValue, color: valueColor || '#2d3436' }}>
          {value}
        </span>
        {copyable && (
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 16, color: '#636e72', marginLeft: 8, cursor: 'pointer' }}
            onClick={() => navigator.clipboard?.writeText(value)}
          >
            content_copy
          </span>
        )}
      </div>
    </div>
  );
}

/* ────────────────────────────────── STYLES ─────────────────────────────────── */

const s: Record<string, React.CSSProperties> = {
  container: {
    fontFamily: "'DM Sans', sans-serif",
    minHeight: '100dvh',
    display: 'flex',
    flexDirection: 'column',
    background: '#f7f8fc',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 20px',
    background: '#ffffff',
    borderBottom: '1px solid #e8e9ed',
  },
  backBtn: {
    background: 'none',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
    display: 'flex',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: 700,
    color: '#1a1a4e',
  },

  body: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '24px 20px 32px',
  },

  /* Status pill */
  statusPill: {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: 20,
    padding: '8px 20px',
    marginBottom: 20,
  },

  /* Icon circles */
  successCircle: {
    width: 64,
    height: 64,
    borderRadius: '50%',
    background: '#27ae60',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  failedCircle: {
    width: 64,
    height: 64,
    borderRadius: '50%',
    background: '#e74c3c',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  pendingCircle: {
    width: 64,
    height: 64,
    borderRadius: '50%',
    background: '#f39c12',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },

  merchantName: {
    fontSize: 20,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: '0 0 4px',
    textAlign: 'center' as const,
  },
  amount: {
    fontSize: 28,
    fontWeight: 800,
    color: '#1a1a4e',
    margin: '0 0 24px',
  },

  /* Warning banner */
  warningBanner: {
    display: 'flex',
    gap: 12,
    background: '#fef9e7',
    borderRadius: 12,
    padding: '14px 16px',
    marginBottom: 24,
    width: '100%',
    borderLeft: '4px solid #f39c12',
  },
  warningTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: '#2d3436',
    margin: '0 0 4px',
  },
  warningText: {
    fontSize: 13,
    color: '#636e72',
    margin: 0,
    lineHeight: 1.5,
  },

  /* Detail card */
  detailCard: {
    width: '100%',
    background: '#ffffff',
    borderRadius: 16,
    padding: '4px 20px',
    marginBottom: 24,
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 0',
    borderBottom: '1px solid #f0f0f0',
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: 600,
    color: '#636e72',
    letterSpacing: 0.5,
    textTransform: 'uppercase' as const,
    flexShrink: 0,
  },
  detailValueRow: {
    display: 'flex',
    alignItems: 'center',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: 500,
    color: '#2d3436',
  },

  /* Buttons */
  primaryBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    padding: 16,
    background: '#6c5ce7',
    color: '#ffffff',
    border: 'none',
    borderRadius: 12,
    fontSize: 16,
    fontWeight: 600,
    fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer',
    marginBottom: 12,
  },
  linkBtn: {
    background: 'none',
    border: 'none',
    color: '#6c5ce7',
    fontSize: 15,
    fontWeight: 600,
    fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer',
    padding: '8px 0',
  },
  pendingDisclaimer: {
    fontSize: 12,
    color: '#636e72',
    textAlign: 'center' as const,
    lineHeight: 1.5,
    margin: '0 0 8px',
    maxWidth: 300,
  },
};
