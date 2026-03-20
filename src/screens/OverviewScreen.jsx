import React from 'react';
import Button from '../components/Button';
import DetailedShelf from '../components/DetailedShelf';

const OverviewScreen = ({ onNext }) => {
  const features = [
    {
      title: 'Stimmungs-Sortierung',
      desc: 'Energetisch, melancholisch oder entspannt? Ordne Platten nach dem Gefühl, das sie dir geben.',
      icon: '✧'
    },
    {
      title: 'Modulares System',
      desc: 'Wächst mit deiner Sammlung. Einfach erweiterbar in Breite und Höhe.',
      icon: '⊞'
    },
    {
      title: 'Persönliche Erinnerungen',
      desc: 'Besondere Fächer für Konzertkarten, Fotos und echte Musikmomente.',
      icon: '♡'
    }
  ];

  return (
    <div className="section animate-fade-in" style={{ 
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '6rem' // account for fixed nav
    }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        
        <div style={{ order: 2 }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Mehr als nur Aufbewahrung.</h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)', marginBottom: '3rem' }}>
            AURA verbindet hochwertiges Interior-Design mit deiner Leidenschaft für Musik. 
            Aus regionalem Holz gefertigt, bietet es einen stilvollen Rahmen für deine wertvollsten Platten.
          </p>
          
          <div style={{ display: 'grid', gap: '2rem', marginBottom: '3rem' }}>
            {features.map((feature, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ 
                  fontSize: '1.5rem', 
                  color: 'var(--color-wood-medium)',
                  background: 'var(--color-bg-alt)',
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {feature.icon}
                </div>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0', fontFamily: 'var(--font-sans)', fontWeight: 600 }}>{feature.title}</h4>
                  <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--color-text-secondary)' }}>{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <Button onClick={() => onNext('mood')}>
            Die Mood-Sortierung entdecken
          </Button>
        </div>

        <div style={{ 
          order: 1, 
          height: '600px', 
          backgroundColor: 'var(--color-bg-alt)',
          borderRadius: 'var(--radius-lg)',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          boxShadow: 'inset 0 0 50px rgba(0,0,0,0.05)'
        }}>
           <DetailedShelf 
             config={{ cols: 2, rows: 2 }} 
             hasMemoryModule={true} 
             activeMood={{ id: 'entspannt', color: '#B39D82', label: 'Entspannt' }} 
           />
        </div>
      </div>
    </div>
  );
};

export default OverviewScreen;
