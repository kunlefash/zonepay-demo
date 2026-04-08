import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

type ViewState = 'detail' | 'pending' | 'failed';

const TX_DATA: Record<string, { merchant: string; amount: string; date: string; source: string; ref: string; status: string; statusColor: string; icon: string }> = {
  'skywings-1': { merchant: 'SkyWings Airlines', amount: '₦185,000', date: '07 Apr 2026, 14:23', source: 'GTBank ****4521', ref: 'TXN-882..91-TA', status: 'SUCCESSFUL', statusColor: '#27ae60', icon: 'flight' },
  'skywings-2': { merchant: 'SkyWings Airlines', amount: '₦185,000', date: '05 Apr 2026, 09:12', source: 'GTBank ****4521', ref: 'TXN-771..42-SW', status: 'SUCCESSFUL', statusColor: '#27ae60', icon: 'flight' },
  'shoprite': { merchant: 'ShopRite Lekki', amount: '₦12,450', date: '03 Apr 2026, 16:45', source: 'GTBank ****4521', ref: 'TXN-553..18-SR', status: 'SUCCESSFUL', statusColor: '#27ae60', icon: 'shopping_cart' },
  'bolt': { merchant: 'Bolt Ride', amount: '₦3,200', date: '01 Apr 2026, 22:10', source: 'GTBank ****4521', ref: 'TXN-442..77-BR', status: 'SUCCESSFUL', statusColor: '#27ae60', icon: 'directions_car' },
  'gtbank': { merchant: 'GTBank Transfer', amount: '₦50,000', date: '28 Mar 2026, 09:15', source: 'GTBank ****4521', ref: 'ZP-882947102', status: 'PENDING', statusColor: '#f39c12', icon: 'account_balance' },
  'chicken': { merchant: 'Chicken Republic', amount: '₦4,800', date: '25 Mar 2026, 13:30', source: 'GTBank ****4521', ref: 'TXN-228..61-CR', status: 'SUCCESSFUL', statusColor: '#27ae60', icon: 'restaurant' },
  'mtn': { merchant: 'MTN Airtime', amount: '₦2,000', date: '22 Mar 2026, 08:00', source: 'GTBank ****4521', ref: 'TXN-117..33-MT', status: 'SUCCESSFUL', statusColor: '#27ae60', icon: 'signal_cellular_alt' },
  'pep': { merchant: 'PEP Stores', amount: '₦8,900', date: '18 Mar 2026, 15:20', source: 'GTBank ****4521', ref: 'TXN-006..92-PS', status: 'SUCCESSFUL', statusColor: '#27ae60', icon: 'storefront' },
  'uber': { merchant: 'Uber Ride', amount: '₦5,600', date: '15 Mar 2026, 19:45', source: 'GTBank ****4521', ref: 'TXN-995..14-UR', status: 'FAILED', statusColor: '#e74c3c', icon: 'directions_car' },
  'access': { merchant: 'Access Bank Transfer', amount: '₦25,000', date: '10 Mar 2026, 11:30', source: 'Access Bank ****7829', ref: 'TXN-884..56-AB', status: 'SUCCESSFUL', statusColor: '#27ae60', icon: 'account_balance' },
};

export function TransactionDetail() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const txId = params.get('id') || 'skywings-1';
  const tx = TX_DATA[txId] || TX_DATA['skywings-1'];
  const isPending = tx.status === 'PENDING';
  const isFailed = tx.status === 'FAILED';

  const [view, setView] = useState<ViewState>(isPending ? 'pending' : 'detail');

  const handleCheckStatus = () => {
    setView('failed');
  };

  // ── PENDING VIEW ──
  if (view === 'pending') {
    return (
      <div style={s.container}>
        <div style={s.header}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#6c5ce7' }}>account_balance_wallet</span>
            <span style={{ fontSize: 18, fontWeight: 700, color: '#1a1a4e' }}>ZonePay</span>
          </div>
          <span className="material-symbols-outlined" style={{ fontSize: 24, color: '#636e72', cursor: 'pointer' }}>help_outline</span>
        </div>

        <div style={s.pendingBody}>
          <div style={s.pendingIcon}>
            <span className="material-symbols-outlined" style={{ fontSize: 40, color: '#f39c12' }}>schedule</span>
          </div>
          <h1 style={s.pendingHeading}>Payment Pending</h1>
          <p style={s.pendingSub}>Your payment is being confirmed. This may take a moment.</p>

          <div style={s.pendingCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <span style={s.pendingLabel}>MERCHANT</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#1a1a4e', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#fff' }}>{tx.icon}</span>
                  </div>
                  <span style={{ fontSize: 16, fontWeight: 600, color: '#1a1a4e' }}>{tx.merchant}</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' as const }}>
                <span style={s.pendingLabel}>STATUS</span>
                <div style={s.awaitingBadge}>AWAITING</div>
              </div>
            </div>
            <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 16 }}>
              <span style={s.pendingLabel}>TOTAL AMOUNT</span>
              <h2 style={{ fontSize: 28, fontWeight: 800, color: '#1a1a4e', margin: '4px 0 0' }}>{tx.amount}</h2>
            </div>
          </div>

          <div style={{ width: '100%', marginBottom: 32 }}>
            <div style={s.infoRow}>
              <span style={s.infoLabel}>Reference ID</span>
              <span style={s.infoValue}>{tx.ref}</span>
            </div>
            <div style={s.infoRow}>
              <span style={s.infoLabel}>Payment Method</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#636e72' }}>account_balance</span>
                <span style={s.infoValue}>Direct Bank</span>
              </div>
            </div>
          </div>

          <button style={s.checkStatusBtn} onClick={handleCheckStatus}>Check Status</button>
          <p style={s.disclaimer}>Your account will not be debited unless the payment is confirmed, for debited amount expect reversal within 24 hours</p>
        </div>

        <div style={s.securedFooter}>
          <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72', marginRight: 4 }}>lock</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#636e72', letterSpacing: 1 }}>SECURED BY ZONEPAY</span>
        </div>
      </div>
    );
  }

  // ── FAILED VIEW ──
  if (view === 'failed') {
    return (
      <div style={s.container}>
        <style>{`@keyframes xPop { 0% { transform: scale(0); } 60% { transform: scale(1.15); } 100% { transform: scale(1); } }`}</style>
        <div style={s.header}>
          <button style={s.backBtn} onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#1a1a4e' }}>arrow_back</span>
          </button>
          <span style={s.headerTitle}>Transaction Status</span>
          <div style={{ width: 22 }} />
        </div>

        <div style={s.failedBody}>
          <div style={s.failedIcon}>
            <span className="material-symbols-outlined" style={{ fontSize: 36, color: '#fff', fontVariationSettings: "'FILL' 1", animation: 'xPop 0.5s cubic-bezier(0.34,1.56,0.64,1)' }}>close</span>
          </div>
          <div style={s.failedBadge}>FAILED</div>
          <h1 style={s.failedHeading}>Payment could not be completed</h1>

          <div style={s.failedCard}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, borderBottom: '1px solid #f0f0f0', paddingBottom: 16 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#f0eef9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#6c5ce7' }}>{tx.icon}</span>
              </div>
              <div>
                <span style={{ fontSize: 11, color: '#636e72', fontWeight: 600, letterSpacing: 0.5 }}>MERCHANT</span>
                <p style={{ fontSize: 16, fontWeight: 600, color: '#1a1a4e', margin: '2px 0 0' }}>{tx.merchant}</p>
              </div>
            </div>
            <span style={{ fontSize: 11, color: '#636e72', fontWeight: 600, letterSpacing: 0.5 }}>TOTAL AMOUNT</span>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: '#1a1a4e', margin: '4px 0 0' }}>{tx.amount}</h2>
          </div>
        </div>

        <div style={s.failedFooter}>
          <button style={s.retryBtn} onClick={() => navigate('/j4-pay/review')}>Retry Payment</button>
          <button style={s.closeBtn} onClick={() => navigate('/dashboard')}>Close</button>
        </div>
      </div>
    );
  }

  // ── DEFAULT DETAIL VIEW ──
  return (
    <div style={s.container}>
      <div style={s.header}>
        <button style={s.backBtn} onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#1a1a4e' }}>arrow_back</span>
        </button>
        <span style={s.headerTitle}>Transaction Details</span>
        <div style={{ width: 22 }} />
      </div>

      <div style={s.detailBody}>
        <div style={{ ...s.statusBadge, background: isFailed ? '#fdeaea' : '#eafaf1' }}>
          <span className="material-symbols-outlined" style={{ fontSize: 14, color: isFailed ? '#e74c3c' : '#27ae60', marginRight: 4, fontVariationSettings: "'FILL' 1" }}>
            {isFailed ? 'cancel' : 'check_circle'}
          </span>
          <span style={{ fontSize: 12, fontWeight: 700, color: isFailed ? '#e74c3c' : '#27ae60', letterSpacing: 0.5 }}>{tx.status}</span>
        </div>

        <h1 style={s.detailMerchant}>{tx.merchant}</h1>
        <h2 style={s.detailAmount}>{tx.amount}</h2>

        <div style={s.detailsCard}>
          {[
            ['DATE AND TIME', tx.date],
            ['FUNDING SOURCE', tx.source],
            ['RECIPIENT', tx.merchant],
            ['TRANSACTION REFERENCE', tx.ref],
            ['TRANSACTION TYPE', 'Checkout'],
          ].map(([label, value], i) => (
            <div key={i} style={s.detailRow}>
              <span style={s.detailLabel}>{label}</span>
              {label === 'FUNDING SOURCE' ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#636e72' }}>account_balance</span>
                  <span style={s.detailValue}>{value}</span>
                </div>
              ) : label === 'TRANSACTION REFERENCE' ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={s.detailValue}>{value}</span>
                  <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#636e72', cursor: 'pointer' }}>content_copy</span>
                </div>
              ) : label === 'TRANSACTION TYPE' ? (
                <span style={s.typeBadge}>{value}</span>
              ) : (
                <span style={s.detailValue}>{value}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div style={s.shareFooter}>
        <button style={s.shareBtn}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#fff', marginRight: 8 }}>share</span>
          Share Receipt
        </button>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 16 }}>
          <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72', marginRight: 4 }}>lock</span>
          <span style={{ fontSize: 12, color: '#636e72' }}>Secured by ZonePay</span>
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#fff' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid #f0f0f0' },
  backBtn: { background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' },
  headerTitle: { fontSize: 17, fontWeight: 600, color: '#1a1a4e' },

  // Detail view
  detailBody: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '28px 20px 20px' },
  statusBadge: { display: 'inline-flex', alignItems: 'center', borderRadius: 20, padding: '6px 16px', marginBottom: 20 },
  detailMerchant: { fontSize: 24, fontWeight: 700, color: '#1a1a4e', margin: '0 0 4px', textAlign: 'center' as const },
  detailAmount: { fontSize: 32, fontWeight: 800, color: '#1a1a4e', margin: '0 0 32px' },
  detailsCard: { width: '100%', borderTop: '1px solid #f0f0f0', paddingTop: 20 },
  detailRow: { marginBottom: 24 },
  detailLabel: { fontSize: 11, fontWeight: 600, color: '#636e72', letterSpacing: 0.8, display: 'block', marginBottom: 6, textTransform: 'uppercase' as const },
  detailValue: { fontSize: 16, fontWeight: 500, color: '#1a1a4e' },
  typeBadge: { display: 'inline-block', fontSize: 13, fontWeight: 500, color: '#1a1a4e', border: '1px solid #dfe6e9', borderRadius: 6, padding: '4px 12px' },
  shareFooter: { padding: '16px 20px 32px' },
  shareBtn: { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },

  // Pending view
  pendingBody: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px 20px' },
  pendingIcon: { width: 80, height: 80, borderRadius: '50%', background: '#fef9e7', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, border: '3px solid #f39c12' },
  pendingHeading: { fontSize: 26, fontWeight: 700, color: '#1a1a4e', margin: '0 0 8px' },
  pendingSub: { fontSize: 15, color: '#636e72', textAlign: 'center' as const, lineHeight: 1.5, margin: '0 0 32px', maxWidth: 300 },
  pendingCard: { width: '100%', border: '1px solid #dfe6e9', borderRadius: 12, padding: 20, marginBottom: 24 },
  pendingLabel: { fontSize: 11, fontWeight: 600, color: '#636e72', letterSpacing: 0.8, textTransform: 'uppercase' as const },
  awaitingBadge: { fontSize: 11, fontWeight: 700, color: '#f39c12', background: '#fef9e7', borderRadius: 4, padding: '3px 10px', marginTop: 4, letterSpacing: 0.5 },
  infoRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f5f5f5' },
  infoLabel: { fontSize: 14, color: '#636e72' },
  infoValue: { fontSize: 14, fontWeight: 600, color: '#1a1a4e' },
  checkStatusBtn: { width: '100%', padding: '16px 0', background: '#f39c12', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginBottom: 16 },
  disclaimer: { fontSize: 12, color: '#636e72', textAlign: 'center' as const, lineHeight: 1.5, maxWidth: 300 },
  securedFooter: { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 0 32px' },

  // Failed view
  failedBody: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px 20px' },
  failedIcon: { width: 80, height: 80, borderRadius: '50%', background: '#e74c3c', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, boxShadow: '0 0 30px rgba(231,76,60,0.2)' },
  failedBadge: { fontSize: 12, fontWeight: 700, color: '#e74c3c', background: '#fdeaea', borderRadius: 4, padding: '4px 14px', letterSpacing: 0.5, marginBottom: 16 },
  failedHeading: { fontSize: 24, fontWeight: 700, color: '#1a1a4e', textAlign: 'center' as const, margin: '0 0 32px', lineHeight: 1.3 },
  failedCard: { width: '100%', border: '1px solid #dfe6e9', borderRadius: 12, padding: 20, marginBottom: 32 },
  failedFooter: { padding: '16px 20px 32px' },
  retryBtn: { width: '100%', padding: '16px 0', background: '#6c5ce7', color: '#fff', border: 'none', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer', marginBottom: 12 },
  closeBtn: { width: '100%', padding: '16px 0', background: 'transparent', color: '#636e72', border: '1.5px solid #dfe6e9', borderRadius: 12, fontSize: 16, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' },
};
