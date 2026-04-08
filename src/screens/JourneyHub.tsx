import React from 'react';
import { useNavigate } from 'react-router-dom';

export function JourneyHub() {
  const navigate = useNavigate();

  const journeys = [
    {
      icon: 'person_add',
      label: 'JOURNEY 1',
      title: 'Fresh Onboarding',
      desc: 'New user, no wallet exists',
      enabled: true,
      route: '/j1/bank-selector',
    },
    {
      icon: 'person_off',
      label: 'JOURNEY 2',
      title: 'Returning User (No PWA)',
      desc: 'Returning user, has linked account, no cookie',
      enabled: true,
      route: '/j2/phone',
    },
    {
      icon: 'person_off',
      label: 'JOURNEY 3',
      title: 'Returning User (Incomplete)',
      desc: 'Has PWA, but no linked account yet',
      enabled: true,
      route: '/j3/welcome',
    },
    {
      icon: 'verified_user',
      label: 'JOURNEY 4',
      title: 'Returning User',
      desc: 'Has PWA and has a linked account',
      enabled: true,
      route: '/j4-pay/review',
    },
    {
      icon: 'add_circle',
      label: 'JOURNEY 5',
      title: 'Add New Account',
      desc: 'Existing user adding a new funding source',
      enabled: true,
      route: '/j4/signin',
    },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span className="material-symbols-outlined" style={styles.headerIcon}>
          hub
        </span>
        <span style={styles.headerText}>Journey Hub</span>
      </div>

      <div style={styles.body}>
        <h1 style={styles.heading}>Test Scenarios</h1>
        <p style={styles.subtitle}>
          Select a simulation journey to verify wallet authorization states and
          onboarding logic.
        </p>

        <div style={styles.cardList}>
          {journeys.map((j, i) => (
            <div key={i} style={styles.card}>
              <div style={styles.cardTop}>
                <div style={styles.iconCircle}>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: 24, color: '#6c5ce7' }}
                  >
                    {j.icon}
                  </span>
                </div>
                <div style={styles.cardContent}>
                  <span style={styles.journeyLabel}>{j.label}</span>
                  <span style={styles.cardTitle}>{j.title}</span>
                  <span style={styles.cardDesc}>{j.desc}</span>
                </div>
              </div>
              <button
                style={{
                  ...styles.launchBtn,
                  opacity: j.enabled ? 1 : 0.4,
                  cursor: j.enabled ? 'pointer' : 'default',
                }}
                onClick={() => j.enabled && navigate(j.route)}
                disabled={!j.enabled}
              >
                Launch →
              </button>
            </div>
          ))}
        </div>

      </div>

      <div style={styles.footer}>
        <span
          className="material-symbols-outlined"
          style={{ fontSize: 16, color: '#636e72', marginRight: 6 }}
        >
          lock
        </span>
        <span style={styles.footerText}>Secured by ZonePay</span>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    fontFamily: "'DM Sans', sans-serif",
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: '#ffffff',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    padding: '16px 20px',
    borderBottom: '1px solid #dfe6e9',
  },
  headerIcon: {
    fontSize: 24,
    color: '#4f46e5',
    marginRight: 8,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 700,
    color: '#4f46e5',
  },
  body: {
    flex: 1,
    padding: '24px 20px',
  },
  heading: {
    fontSize: 26,
    fontWeight: 700,
    color: '#1a1a4e',
    margin: '0 0 8px 0',
  },
  subtitle: {
    fontSize: 14,
    color: '#636e72',
    margin: '0 0 24px 0',
    lineHeight: 1.5,
  },
  cardList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  card: {
    border: '1px solid #dfe6e9',
    borderRadius: 12,
    padding: 21,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: '50%',
    background: '#f0eef9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  cardContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  journeyLabel: {
    fontSize: 10,
    fontWeight: 700,
    color: '#6c5ce7',
    letterSpacing: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: '#2d3436',
  },
  cardDesc: {
    fontSize: 13,
    color: '#636e72',
  },
  launchBtn: {
    background: 'none',
    border: 'none',
    color: '#6c5ce7',
    fontWeight: 600,
    fontSize: 14,
    fontFamily: "'DM Sans', sans-serif",
    whiteSpace: 'nowrap',
  },
  envCard: {
    marginTop: 28,
    background: '#f0eef9',
    borderRadius: 12,
    padding: '16px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  envLabel: {
    fontSize: 11,
    fontWeight: 700,
    color: '#6c5ce7',
    letterSpacing: 1,
  },
  envValue: {
    fontSize: 14,
    fontWeight: 500,
    color: '#1a1a4e',
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px 0 24px',
    borderTop: '1px solid #dfe6e9',
  },
  footerText: {
    fontSize: 13,
    color: '#636e72',
  },
};
