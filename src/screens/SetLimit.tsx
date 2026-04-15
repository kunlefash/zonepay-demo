import React from 'react';
import { useNavigate } from 'react-router-dom';

export function SetLimit() {
  const navigate = useNavigate();

  const navItems = [
    { icon: 'home', label: 'Home', path: '/' },
    { icon: 'tune', label: 'Set Limit', path: '/set-limit' },
    { icon: 'person', label: 'Profile', path: '/profile' },
  ];

  const features = [
    {
      icon: 'speed',
      title: 'Daily spend cap',
      desc: 'Manage your total daily outflow',
    },
    {
      icon: 'credit_score',
      title: 'Per-transaction limit',
      desc: 'Prevent high-value accidental payments',
    },
  ];

  return (
    <div style={s.container}>
      {/* Header */}
      <div style={s.header}>
        <div style={{ width: 22 }} />
        <h1 style={s.headerTitle}>Set Limit</h1>
        <div style={{ width: 22 }} />
      </div>

      <div style={s.body}>
        {/* Coming Soon badge */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <span style={s.comingSoonBadge}>COMING SOON</span>
        </div>

        {/* Large icon */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
          <div style={s.iconContainer}>
            <div style={s.mainCircle}>
              <span className="material-symbols-outlined" style={{ fontSize: 36, color: '#fff' }}>edit_note</span>
            </div>
            <div style={s.shieldBadge}>
              <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#fff' }}>verified_user</span>
            </div>
          </div>
        </div>

        {/* Heading */}
        <h2 style={s.heading}>Spending Limits</h2>
        <p style={s.subtitle}>
          Set daily caps and per-transaction limits to stay in control of your payments.
        </p>

        {/* Feature cards */}
        <div style={s.featureList}>
          {features.map(f => (
            <div key={f.title} style={s.featureCard}>
              <div style={s.featureIcon}>
                <span className="material-symbols-outlined" style={{ fontSize: 22, color: '#6c5ce7' }}>{f.icon}</span>
              </div>
              <div>
                <p style={s.featureTitle}>{f.title}</p>
                <p style={s.featureDesc}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Abstract blob illustration placeholder */}
        <div style={s.blobContainer}>
          <div style={s.blob1} />
          <div style={s.blob2} />
          <div style={s.blob3} />
        </div>

        {/* Footer text */}
        <p style={s.footerText}>
          Spending controls are in development. You'll receive a notification when this feature launches.
        </p>
      </div>

      {/* Bottom nav */}
      <div style={s.bottomNav}>
        {navItems.map(item => {
          const active = item.path === '/set-limit';
          return (
            <button key={item.label} style={s.navItem} onClick={() => navigate(item.path)}>
              <span className="material-symbols-outlined" style={{ fontSize: 24, color: active ? '#6c5ce7' : '#b2bec3' }}>{item.icon}</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: active ? '#6c5ce7' : '#b2bec3', marginTop: 2 }}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  container: { fontFamily: "'DM Sans', sans-serif", minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: '#f7f8fc' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px 12px', background: '#fff' },
  headerTitle: { fontSize: 18, fontWeight: 700, color: '#1a1a4e', margin: 0 },
  body: { flex: 1, padding: '24px 24px 100px', display: 'flex', flexDirection: 'column' as const, alignItems: 'center' },
  comingSoonBadge: { fontSize: 11, fontWeight: 700, color: '#27ae60', background: '#eafaf1', padding: '6px 16px', borderRadius: 20, letterSpacing: 1 },
  iconContainer: { position: 'relative' as const, width: 80, height: 80 },
  mainCircle: { width: 72, height: 72, borderRadius: '50%', background: '#27ae60', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  shieldBadge: { position: 'absolute' as const, bottom: 0, right: 0, width: 28, height: 28, borderRadius: '50%', background: '#6c5ce7', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid #f7f8fc' },
  heading: { fontSize: 24, fontWeight: 700, color: '#1a1a4e', margin: '0 0 8px', textAlign: 'center' as const },
  subtitle: { fontSize: 14, color: '#636e72', lineHeight: 1.6, margin: '0 0 28px', textAlign: 'center' as const, maxWidth: 300 },
  featureList: { display: 'flex', flexDirection: 'column' as const, gap: 12, width: '100%', marginBottom: 28 },
  featureCard: { display: 'flex', alignItems: 'center', gap: 14, background: '#fff', borderRadius: 16, padding: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  featureIcon: { width: 44, height: 44, borderRadius: 12, background: '#f0eef9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  featureTitle: { fontSize: 15, fontWeight: 600, color: '#2d3436', margin: '0 0 2px' },
  featureDesc: { fontSize: 13, color: '#636e72', margin: 0 },
  blobContainer: { position: 'relative' as const, width: '100%', height: 120, marginBottom: 20, overflow: 'hidden', borderRadius: 16 },
  blob1: { position: 'absolute' as const, width: 90, height: 90, borderRadius: '50%', background: 'rgba(108,92,231,0.15)', top: 10, left: '20%' },
  blob2: { position: 'absolute' as const, width: 70, height: 70, borderRadius: '50%', background: 'rgba(39,174,96,0.12)', top: 30, left: '50%' },
  blob3: { position: 'absolute' as const, width: 100, height: 100, borderRadius: '50%', background: 'rgba(26,26,78,0.08)', top: 0, right: '10%' },
  footerText: { fontSize: 13, color: '#636e72', textAlign: 'center' as const, lineHeight: 1.5, maxWidth: 300 },
  bottomNav: { position: 'fixed' as const, bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 390, background: '#fff', display: 'flex', justifyContent: 'space-around', padding: '10px 0 20px', borderTop: '1px solid #e8e9ed' },
  navItem: { background: 'none', border: 'none', display: 'flex', flexDirection: 'column' as const, alignItems: 'center', cursor: 'pointer', padding: 0 },
};
