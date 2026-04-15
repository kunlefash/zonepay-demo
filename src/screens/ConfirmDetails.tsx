import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export function ConfirmDetails() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(true);

  const prefix = pathname.startsWith('/j3') ? '/j3' : '/j1';

  const handleConfirm = () => {
    navigate(`${prefix}/biometric`);
  };

  const handleEdit = () => {
    navigate(-1);
  };

  if (!visible) return null;

  return (
    <div style={s.overlay}>
      <div style={s.backdrop} onClick={handleEdit} />
      <div style={s.sheet}>
        {/* Drag handle */}
        <div style={s.handleWrap}>
          <div style={s.handle} />
        </div>

        <h2 style={s.heading}>Confirm Your Details</h2>

        {/* Detail rows */}
        <div style={s.rows}>
          <div style={s.row}>
            <span style={s.rowLabel}>PHONE</span>
            <span style={s.rowValue}>0801 234 5678</span>
          </div>
          <div style={s.divider} />

          <div style={s.row}>
            <span style={s.rowLabel}>BANK</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#6c5ce7' }}>
                account_balance
              </span>
              <span style={s.rowValue}>Zenith Bank</span>
            </div>
          </div>
          <div style={s.divider} />

          <div style={s.row}>
            <span style={s.rowLabel}>ACCOUNT</span>
            <span style={s.rowValue}>2012345678</span>
          </div>
          <div style={s.divider} />

          <div style={s.row}>
            <span style={s.rowLabel}>ACCOUNT HOLDER</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={s.rowValue}>AMARA OKAFOR</span>
              <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#27ae60', fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
            </div>
          </div>
        </div>

        {/* Consent text */}
        <p style={s.consent}>
          By continuing, you agree to link this account for payments via{' '}
          <span style={{ color: '#6c5ce7', fontWeight: 600 }}>ZonePay</span>.
        </p>

        {/* Confirm button */}
        <button style={s.btn} onClick={handleConfirm}>
          Confirm Details
        </button>

        {/* Edit link */}
        <div style={s.editLink} onClick={handleEdit}>
          Edit Details
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'fixed',
    inset: 0,
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    fontFamily: "'DM Sans', sans-serif",
  },
  backdrop: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    position: 'relative',
    width: '100%',
    maxWidth: 400,
    background: '#fff',
    borderRadius: 24,
    padding: '12px 24px 32px',
    zIndex: 1,
    boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
    margin: '0 16px',
  },
  handleWrap: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: 20,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    background: '#e8e9ed',
  },
  heading: {
    fontSize: 20,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: '0 0 24px',
  },
  rows: { marginBottom: 20 },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 0',
  },
  rowLabel: {
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: 0.5,
    color: '#636e72',
    textTransform: 'uppercase' as const,
  },
  rowValue: {
    fontSize: 15,
    fontWeight: 600,
    color: '#2d3436',
  },
  divider: {
    height: 1,
    background: '#e8e9ed',
  },
  consent: {
    fontSize: 13,
    color: '#636e72',
    textAlign: 'center' as const,
    lineHeight: 1.5,
    margin: '0 0 24px',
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
  editLink: {
    textAlign: 'center' as const,
    fontSize: 14,
    fontWeight: 600,
    color: '#6c5ce7',
    marginTop: 16,
    cursor: 'pointer',
  },
};
