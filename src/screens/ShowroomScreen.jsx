import React from 'react';
import Button from '../components/Button';

const ShowroomScreen = ({ onNext }) => {
  return (
    <div className="section animate-fade-in" style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        
        <span style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
          Haptisches Erlebnis
        </span>
        <h2 style={{ marginTop: '1rem', marginBottom: '2rem' }}>Holz muss man fühlen.</h2>
        <p style={{ 
          fontSize: '1.25rem', 
          color: 'var(--color-text-secondary)', 
          maxWidth: '600px', 
          margin: '0 auto 4rem auto' 
        }}>
          Besuche uns in unseren Showrooms in Berlin, Hamburg oder München. Rieche das Holz, teste die Verarbeitung und lass dich inspirieren.
        </p>
        
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem',
          flexWrap: 'wrap',
          marginBottom: '4rem'
        }}>
          {['Berlin - Mitte', 'Hamburg - Schanze', 'München - Glockenbach'].map((city, i) => (
            <div key={i} style={{
              width: '250px',
              padding: '2rem',
              backgroundColor: '#fff',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid rgba(0,0,0,0.05)'
            }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>📍</div>
              <h4 style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, marginBottom: '0.5rem' }}>{city}</h4>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                Mo - Sa: 10:00 - 19:00 Uhr
              </p>
              <a href="#" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-wood-dark)', textDecoration: 'underline' }}>Termin buchen</a>
            </div>
          ))}
        </div>

        <Button onClick={() => onNext('checkout')}>
          Vorbestellen & Gewinnen
        </Button>

      </div>
    </div>
  );
};

export default ShowroomScreen;
