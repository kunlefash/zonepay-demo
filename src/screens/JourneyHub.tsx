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
      route: '/j1/bank-selector',
      color: '#6c5ce7',
    },
    {
      icon: 'person_off',
      label: 'JOURNEY 2',
      title: 'Returning User (No PWA)',
      desc: 'Returning user, has linked account, no cookie',
      route: '/j2/bank-selector',
      color: '#e67e22',
    },
    {
      icon: 'person_off',
      label: 'JOURNEY 3',
      title: 'Returning User (Incomplete)',
      desc: 'Has PWA, but no linked account yet',
      route: '/j3/bank-selector',
      color: '#3498db',
    },
    {
      icon: 'add_circle',
      label: 'JOURNEY 4',
      title: 'Add New Account',
      desc: 'Existing user adding a new funding source',
      route: '/j4/signin',
      color: '#27ae60',
    },
    {
      icon: 'verified_user',
      label: 'JOURNEY 5',
      title: 'Returning User (Full)',
      desc: 'Has PWA and has a linked account',
      route: '/j5/bank-selector',
      color: '#8e44ad',
    },
  ];

  return (
    <div style={s.container}>
      {/* Header */}
      <div style={s.header}>
        <div style={s.logoRow}>
          <img src="/zonepay-logo.svg" alt="ZonePay" style={{ height: 22 }} />
        </div>
        <span style={s.badge}>DEMO</span>
      </div>

      <div style={s.body}>
        <h1 style={s.heading}>Journey Hub</h1>
        <p style={s.subtitle}>
          Select a simulation journey to verify wallet authorization states and onboarding logic.
        </p>

        <div style={s.cardList}>
          {journeys.map((j, i) => (
            <div
              key={i}
              style={s.card}
              onClick={() => navigate(j.route)}
            >
              <div style={s.cardInner}>
                <div style={{ ...s.iconCircle, background: `${j.color}15` }}>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: 22, color: j.color }}
                  >
                    {j.icon}
                  </span>
                </div>
                <div style={s.cardContent}>
                  <span style={{ ...s.journeyLabel, color: j.color }}>{j.label}</span>
                  <span style={s.cardTitle}>{j.title}</span>
                  <span style={s.cardDesc}>{j.desc}</span>
                </div>
              </div>
              <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#b2bec3', flexShrink: 0 }}>chevron_right</span>
            </div>
          ))}
        </div>
      </div>

      <div style={s.footer}>
        <span className="material-symbols-outlined" style={{ fontSize: 14, color: '#636e72', marginRight: 4 }}>lock</span>
        <span style={s.footerText}>Secured by ZonePay</span>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f7f8fc' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px 16px', background: '#fff', borderBottom: '1px solid #e8e9ed' },
  logoRow: { display: 'flex', alignItems: 'center', gap: 8 },
  logoDot: { width: 10, height: 10, borderRadius: '50%', background: '#6c5ce7' },
  logoText: { fontSize: 18, fontWeight: 700, color: '#1a1a4e' },
  badge: { fontSize: 11, fontWeight: 700, color: '#6c5ce7', background: '#f0eef9', padding: '4px 12px', borderRadius: 20, letterSpacing: 1 },
  body: { flex: 1, padding: '24px 20px 24px' },
  heading: { fontSize: 26, fontWeight: 700, color: '#1a1a4e', margin: '0 0 8px' },
  subtitle: { fontSize: 14, color: '#636e72', margin: '0 0 24px', lineHeight: 1.5 },
  cardList: { display: 'flex', flexDirection: 'column' as const, gap: 12 },
  card: { background: '#ffffff', borderRadius: 16, padding: '18px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', cursor: 'pointer', transition: 'box-shadow 0.2s' },
  cardInner: { display: 'flex', alignItems: 'center', gap: 14 },
  iconCircle: { width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  cardContent: { display: 'flex', flexDirection: 'column' as const, gap: 1 },
  journeyLabel: { fontSize: 10, fontWeight: 700, letterSpacing: 1 },
  cardTitle: { fontSize: 15, fontWeight: 600, color: '#2d3436' },
  cardDesc: { fontSize: 12, color: '#636e72', lineHeight: 1.3 },
  footer: { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px 0 28px', borderTop: '1px solid #e8e9ed' },
  footerText: { fontSize: 13, color: '#636e72' },
};
