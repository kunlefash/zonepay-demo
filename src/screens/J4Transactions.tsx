import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type FilterTab = 'All' | 'Successful' | 'Pending' | 'Failed';

const allTransactions = [
  {
    id: 'metro-2',
    merchant: 'Metro Supermarket',
    time: '14:23',
    amount: '₦8,200',
    status: 'Successful' as const,
    avatarLetter: 'M',
    avatarColor: '#6c5ce7',
    group: 'TODAY',
  },
  {
    id: 'lekki-1',
    merchant: 'Lekki Pharmacy',
    time: '11:05',
    amount: '₦4,800',
    status: 'Pending' as const,
    avatarLetter: 'L',
    avatarColor: '#0984e3',
    group: 'TODAY',
  },
  {
    id: 'travelbot-1',
    merchant: 'TravelBot',
    time: '16:40',
    amount: '₦185,000',
    status: 'Successful' as const,
    avatarLetter: 'T',
    avatarColor: '#1a1a4e',
    group: 'YESTERDAY',
    badge: 'AGENT',
  },
  {
    id: 'metro-1',
    merchant: 'Metro Supermarket',
    time: '09:15',
    amount: '₦12,400',
    status: 'Successful' as const,
    avatarLetter: 'M',
    avatarColor: '#6c5ce7',
    group: '8 APR 2026',
  },
  {
    id: 'kola-1',
    merchant: 'Kola Pharmacy',
    time: '08:22',
    amount: '₦2,300',
    status: 'Failed' as const,
    avatarLetter: 'K',
    avatarColor: '#e74c3c',
    group: '8 APR 2026',
  },
];

const statusColorMap: Record<string, string> = {
  Successful: '#27ae60',
  Pending: '#f39c12',
  Failed: '#e74c3c',
};

export function J4Transactions() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');

  const filters: FilterTab[] = ['All', 'Successful', 'Pending', 'Failed'];

  const filtered =
    activeFilter === 'All'
      ? allTransactions
      : allTransactions.filter((tx) => tx.status === activeFilter);

  // Group transactions
  const groups: { label: string; items: typeof allTransactions }[] = [];
  filtered.forEach((tx) => {
    const existing = groups.find((g) => g.label === tx.group);
    if (existing) {
      existing.items.push(tx);
    } else {
      groups.push({ label: tx.group, items: [tx] });
    }
  });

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
        <span style={s.headerTitle}>Transactions</span>
        <div style={{ width: 22 }} />
      </div>

      {/* Filter tabs */}
      <div style={s.filterRow}>
        {filters.map((f) => (
          <button
            key={f}
            style={{
              ...s.filterTab,
              ...(activeFilter === f ? s.filterTabActive : {}),
            }}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Transaction groups */}
      <div style={s.body}>
        {groups.map((group) => (
          <div key={group.label} style={{ marginBottom: 20 }}>
            <p style={s.groupLabel}>{group.label}</p>
            {group.items.map((tx) => (
              <div
                key={tx.id + tx.time}
                style={s.txItem}
                onClick={() => navigate(`/tx?id=${tx.id}`)}
              >
                <div
                  style={{
                    ...s.txAvatar,
                    background: tx.avatarColor,
                  }}
                >
                  <span style={s.txAvatarLetter}>{tx.avatarLetter}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={s.txMerchantRow}>
                    <span style={s.txMerchant}>{tx.merchant}</span>
                    {tx.badge && (
                      <span style={s.agentBadge}>{tx.badge}</span>
                    )}
                  </div>
                  <p style={s.txTime}>{tx.time}</p>
                </div>
                <div style={{ textAlign: 'right' as const, flexShrink: 0 }}>
                  <p style={s.txAmount}>₦{tx.amount.replace('₦', '')}</p>
                  <p
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: statusColorMap[tx.status],
                      margin: '2px 0 0',
                    }}
                  >
                    {tx.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Spacer */}
      <div style={{ height: 80 }} />

      {/* Bottom Nav */}
      <div style={s.bottomNav}>
        <div style={s.navItem} onClick={() => navigate('/dashboard')}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 24, color: '#94a3b8' }}
          >
            home
          </span>
          <span style={s.navLabel}>Home</span>
        </div>
        <div style={s.navItem} onClick={() => navigate('/set-limit')}>
          <span
            className="material-symbols-outlined"
            style={{
              fontSize: 24,
              color: '#6c5ce7',
              fontVariationSettings: "'FILL' 1",
            }}
          >
            tune
          </span>
          <span style={{ ...s.navLabel, color: '#6c5ce7' }}>Set Limit</span>
        </div>
        <div style={s.navItem} onClick={() => navigate('/profile')}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 24, color: '#94a3b8' }}
          >
            person
          </span>
          <span style={s.navLabel}>Profile</span>
        </div>
      </div>
    </div>
  );
}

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
  },
  backBtn: {
    background: 'none',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
    display: 'flex',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1a1a4e',
  },

  /* Filter tabs */
  filterRow: {
    display: 'flex',
    gap: 8,
    padding: '12px 20px',
    overflowX: 'auto' as const,
    background: '#ffffff',
    borderBottom: '1px solid #e8e9ed',
  },
  filterTab: {
    padding: '8px 18px',
    borderRadius: 20,
    border: '1px solid #e8e9ed',
    background: '#ffffff',
    color: '#636e72',
    fontSize: 13,
    fontWeight: 600,
    fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer',
    whiteSpace: 'nowrap' as const,
    flexShrink: 0,
  },
  filterTabActive: {
    background: '#6c5ce7',
    color: '#ffffff',
    border: '1px solid #6c5ce7',
  },

  /* Body */
  body: {
    flex: 1,
    padding: '16px 16px 0',
  },
  groupLabel: {
    fontSize: 11,
    fontWeight: 700,
    color: '#636e72',
    letterSpacing: 1,
    margin: '0 0 10px',
    textTransform: 'uppercase' as const,
  },

  /* Transaction items */
  txItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '14px 16px',
    background: '#ffffff',
    borderRadius: 16,
    marginBottom: 8,
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  txAvatar: {
    width: 44,
    height: 44,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  txAvatarLetter: {
    fontSize: 18,
    fontWeight: 700,
    color: '#ffffff',
  },
  txMerchantRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  txMerchant: {
    fontSize: 15,
    fontWeight: 600,
    color: '#2d3436',
  },
  agentBadge: {
    fontSize: 9,
    fontWeight: 700,
    color: '#f39c12',
    background: '#fef9e7',
    borderRadius: 4,
    padding: '2px 6px',
    letterSpacing: 0.5,
  },
  txTime: {
    fontSize: 12,
    color: '#636e72',
    margin: '2px 0 0',
  },
  txAmount: {
    fontSize: 15,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: 0,
  },

  /* Bottom nav */
  bottomNav: {
    position: 'fixed' as const,
    bottom: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    width: '100%',
    maxWidth: 390,
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: '10px 0 20px',
    background: '#ffffff',
    borderTop: '1px solid #e8e9ed',
  },
  navItem: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: 2,
    cursor: 'pointer',
  },
  navLabel: {
    fontSize: 10,
    color: '#94a3b8',
    fontWeight: 600,
  },
};
