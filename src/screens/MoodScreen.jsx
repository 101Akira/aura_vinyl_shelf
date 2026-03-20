import React, { useState } from 'react';
import Button from '../components/Button';
import DetailedShelf from '../components/DetailedShelf';

const MoodScreen = ({ onNext }) => {
  const moods = [
    { id: 'entspannt', label: 'Entspannt', color: '#B39D82', desc: 'Sonntagmorgen bei Kaffee und Regen.' },
    { id: 'energetisch', label: 'Energetisch', color: '#D47A4A', desc: 'Vor der Party oder beim Workout.' },
    { id: 'nostalgisch', label: 'Nostalgisch', color: '#8899A6', desc: 'Erinnerungen an alte Zeiten.' },
    { id: 'party', label: 'Party', color: '#C94B4B', desc: 'Die Nacht gehört uns.' },
    { id: 'melancholisch', label: 'Melancholisch', color: '#4A5B69', desc: 'Tiefe Gedanken in der Nacht.' },
  ];

  const [activeMood, setActiveMood] = useState(moods[0]);

  return (
    <div className="section animate-fade-in" style={{ minHeight: '100vh', paddingBottom: '8rem' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
            Die Mood-Sortierung
          </span>
          <h2 style={{ marginTop: '1rem' }}>Finde den perfekten Klang <br/> für deinen Moment.</h2>
        </div>

        <div style={{ display: 'flex', gap: '3rem', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
          
          {/* Detailed Shelf Visualization */}
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
             <DetailedShelf activeMood={activeMood} config={{ cols: 3, rows: 3 }} />
          </div>

          <div style={{ 
            textAlign: 'center',
            maxWidth: '500px',
            height: '40px',
            color: 'var(--color-wood-dark)',
            fontStyle: 'italic',
            fontSize: '1.25rem',
            fontFamily: 'var(--font-serif)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderBottom: '1px solid var(--color-wood-light)',
            paddingBottom: '20px'
          }}>
            "{activeMood.desc}"
          </div>

          {/* Mood Selector Buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '1rem' }}>
            {moods.map((mood) => (
              <button
                key={mood.id}
                onClick={() => setActiveMood(mood)}
                style={{
                  padding: '1rem 2rem',
                  borderRadius: 'var(--radius-lg)',
                  border: activeMood.id === mood.id ? `2px solid ${mood.color}` : '2px solid transparent',
                  backgroundColor: activeMood.id === mood.id ? `${mood.color}15` : 'var(--color-bg-alt)',
                  color: activeMood.id === mood.id ? mood.color : 'var(--color-text-primary)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1rem',
                  fontWeight: activeMood.id === mood.id ? 600 : 400,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: activeMood.id === mood.id ? `0 4px 15px ${mood.color}40` : 'var(--shadow-sm)'
                }}
                onMouseOver={(e) => {
                  if (activeMood.id !== mood.id) e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseOut={(e) => {
                  if (activeMood.id !== mood.id) e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                {mood.label}
              </button>
            ))}
          </div>

          <div style={{ marginTop: '4rem' }}>
            <Button onClick={() => onNext('configurator')}>
              Dein Regal konfigurieren
            </Button>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default MoodScreen;
