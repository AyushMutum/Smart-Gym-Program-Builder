import { Moon, Sun, Dumbbell } from 'lucide-react';

export default function Header({ dark, onToggle }) {
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'var(--bg)',
      borderBottom: '1px solid var(--border)',
      padding: '0 24px',
      height: 60,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backdropFilter: 'blur(12px)',
      backgroundColor: 'rgba(15,15,19,0.85)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 36, height: 36,
          borderRadius: 10,
          background: 'linear-gradient(135deg, #6c63ff, #ff6584)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Dumbbell size={18} color="#fff" />
        </div>
        <div>
          <div style={{ fontWeight: 900, fontSize: 16, color: 'var(--text)', letterSpacing: '-0.3px' }}>
            GymForge
          </div>
          <div style={{ fontSize: 10, color: 'var(--muted)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', marginTop: -1 }}>
            Program Builder
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{
          background: 'rgba(34,197,94,0.12)',
          color: '#22c55e',
          borderRadius: 20,
          padding: '3px 10px',
          fontSize: 11,
          fontWeight: 700,
        }}>
          FREE · NO ACCOUNT
        </span>

        <button
          onClick={onToggle}
          style={{
            width: 36, height: 36,
            borderRadius: 10,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text)',
            transition: 'all 0.2s',
          }}
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}
