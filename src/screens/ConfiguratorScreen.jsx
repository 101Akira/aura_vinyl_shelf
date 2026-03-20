import React, { useState } from 'react';
import Button from '../components/Button';
import DetailedShelf from '../components/DetailedShelf';

const ConfiguratorScreen = ({ onNext }) => {
  const woods = [
    { 
      id: 'eiche', label: 'Wildeiche', color: '#a67b5b',
      theme: { dark: '#6f4e37', medium: '#a67b5b', light: '#d4b595', darker: '#5c4033', shadow: '#8a6245' }
    },
    { 
      id: 'nussbaum', label: 'Nussbaum', color: '#5c4033',
      theme: { dark: '#3e2a21', medium: '#5c4033', light: '#8a6245', darker: '#2a1c15', shadow: '#4d3022' }
    },
    { 
      id: 'esche', label: 'Esche Hell', color: '#d4b595',
      theme: { dark: '#a67b5b', medium: '#d4b595', light: '#e8d5c4', darker: '#8b6448', shadow: '#bd9673' }
    },
  ];

  const sizes = [
    { id: '2x2', label: 'Kompakt (2x2)', cols: 2, rows: 2 },
    { id: '3x2', label: 'Klassiker (3x2)', cols: 3, rows: 2 },
    { id: '3x3', label: 'Sammler (3x3)', cols: 3, rows: 3 },
  ];

  const [activeWood, setActiveWood] = useState(woods[0]);
  const [activeSize, setActiveSize] = useState(sizes[1]);
  const [hasMemoryModule, setHasMemoryModule] = useState(true);

  // Generate grid cells based on size
  const cells = Array.from({ length: activeSize.cols * activeSize.rows });

  return (
    <div className="section animate-fade-in" style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg-alt)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2>Gestalte dein AURA.</h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.125rem' }}>Passe Material und Größe an deinen Raum an.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
          
          {/* Controls */}
          <div style={{ background: '#fff', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}>
            
            <div style={{ marginBottom: '2.5rem' }}>
              <h4 style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', fontSize: '0.875rem', letterSpacing: '0.05em' }}>
                1. Holzart wählen
              </h4>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {woods.map(wood => (
                  <div 
                    key={wood.id}
                    onClick={() => setActiveWood(wood)}
                    style={{
                      width: '60px',
                      height: '60px',
                      backgroundColor: wood.color,
                      borderRadius: '50%',
                      cursor: 'pointer',
                      border: activeWood.id === wood.id ? '4px solid var(--color-text-primary)' : '4px solid transparent',
                      boxShadow: 'var(--shadow-sm)',
                      transition: 'all 0.2s',
                      title: wood.label
                    }}
                  />
                ))}
              </div>
              <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Ausgewählt: {activeWood.label}</p>
            </div>

            <div style={{ marginBottom: '2.5rem' }}>
              <h4 style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', fontSize: '0.875rem', letterSpacing: '0.05em' }}>
                2. Größe wählen
              </h4>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {sizes.map(size => (
                  <button
                    key={size.id}
                    onClick={() => setActiveSize(size)}
                    style={{
                      padding: '0.75rem 1.5rem',
                      borderRadius: 'var(--radius-sm)',
                      background: activeSize.id === size.id ? 'var(--color-text-primary)' : 'transparent',
                      color: activeSize.id === size.id ? '#fff' : 'var(--color-text-primary)',
                      border: '1px solid var(--color-text-primary)',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-sans)',
                      transition: 'all 0.2s'
                    }}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '3rem' }}>
               <h4 style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', fontSize: '0.875rem', letterSpacing: '0.05em' }}>
                3. Extras
              </h4>
              <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={hasMemoryModule}
                  onChange={() => setHasMemoryModule(!hasMemoryModule)}
                  style={{ width: '20px', height: '20px', accentColor: 'var(--color-wood-dark)' }}
                />
                <span style={{ fontSize: '1rem', color: 'var(--color-text-primary)' }}>Erinnerungs-Modul (für Tickets & Fotos)</span>
              </label>
            </div>

            <Button onClick={() => onNext('memory')} style={{ width: '100%'} }>
              Weiter zu Erinnerungen
            </Button>
          </div>

          {/* Visualization */}
          <div style={{ 
            height: '100%', 
            minHeight: '400px',
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.03)',
            borderRadius: 'var(--radius-lg)',
            padding: '2rem'
          }}>
             <DetailedShelf config={activeSize} hasMemoryModule={hasMemoryModule} woodTheme={activeWood.theme} />
          </div>

        </div>
      </div>
    </div>
  );
};

export default ConfiguratorScreen;
