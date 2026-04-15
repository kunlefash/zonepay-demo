import React, { useEffect, useState } from 'react';

type BannerPhase = 'amber' | 'green' | 'hidden';

interface NibssBannerProps {
  visible: boolean;
  onComplete?: () => void;
}

export function NibssBanner({ visible, onComplete }: NibssBannerProps) {
  const [phase, setPhase] = useState<BannerPhase>('amber');

  useEffect(() => {
    if (!visible) return;
    setPhase('amber');
    const greenTimer = setTimeout(() => setPhase('green'), 20000);
    const hideTimer = setTimeout(() => {
      setPhase('hidden');
      onComplete?.();
    }, 25000);
    return () => {
      clearTimeout(greenTimer);
      clearTimeout(hideTimer);
    };
  }, [visible, onComplete]);

  if (!visible || phase === 'hidden') return null;

  if (phase === 'green') {
    return (
      <div style={s.greenBanner}>
        <div style={s.greenContent}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 20, color: '#fff', fontVariationSettings: "'FILL' 1" }}
          >
            check_circle
          </span>
          <span style={s.greenText}>Bank account fully linked</span>
        </div>
      </div>
    );
  }

  return (
    <div style={s.amberBanner}>
      <div style={s.amberTop}>
        <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#fff' }}>
          info
        </span>
        <span style={s.amberTitle}>Activating your NIBSS mandate</span>
      </div>
      <div style={s.amberBody}>
        <div style={s.amberText}>
          This usually takes 2-5 minutes. You can wait here or close — we'll notify you when it's done.
        </div>
        <div style={s.illustrationWrap}>
          {/* Shopping bag illustration approximation */}
          <div style={s.bagOuter}>
            <span className="material-symbols-outlined" style={{ fontSize: 32, color: '#e74c3c' }}>
              shopping_bag
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  amberBanner: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    background: 'linear-gradient(135deg, #6c5ce7, #5a4bd1)',
  },
  amberTop: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '14px 16px 8px',
  },
  amberTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: '#fff',
  },
  amberBody: {
    display: 'flex',
    alignItems: 'flex-end',
    padding: '0 16px 14px',
    gap: 12,
  },
  amberText: {
    flex: 1,
    fontSize: 12,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 1.5,
  },
  illustrationWrap: {
    flexShrink: 0,
  },
  bagOuter: {
    width: 56,
    height: 56,
    borderRadius: 12,
    background: 'rgba(255,255,255,0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  greenBanner: {
    width: '100%',
    borderRadius: 16,
    background: '#27ae60',
    padding: '16px',
  },
  greenContent: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  greenText: {
    fontSize: 15,
    fontWeight: 700,
    color: '#fff',
  },
};
