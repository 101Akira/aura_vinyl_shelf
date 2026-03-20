import React from 'react';

const Navigation = ({ onNavigate, currentScreen }) => {
  return (
    <nav style={{ 
      padding: '2rem var(--spacing-md)', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      backgroundColor: 'rgba(249, 246, 240, 0.9)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(0,0,0,0.05)'
    }}>
      <div 
        onClick={() => onNavigate('hero')}
        style={{ 
          fontFamily: 'var(--font-serif)', 
          fontSize: '1.75rem', 
          fontWeight: 600, 
          letterSpacing: '0.1em',
          cursor: 'pointer',
          color: 'var(--color-wood-dark)'
        }}>
        AURA
      </div>
      
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', display: 'none' /* Will show later or keep minimal */ }}>
        {/* We can add a simple progress indicator or step menu here later */}
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button 
          onClick={() => onNavigate('menu')}
          style={{ 
          background: 'none', 
          border: 'none', 
          cursor: 'pointer', 
          fontFamily: 'var(--font-sans)',
          fontSize: '0.875rem',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          color: 'var(--color-text-secondary)',
          transition: 'color 0.3s'
        }}
        onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-text-primary)'}
        onMouseOut={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}
        >
          Übersicht
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
