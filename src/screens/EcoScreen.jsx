import React from 'react';
import Button from '../components/Button';

const EcoScreen = ({ onNext }) => {
  return (
    <div className="section animate-fade-in" style={{ 
      minHeight: '100vh', 
      backgroundColor: 'var(--color-wood-dark)', 
      color: '#fff',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        
        <div>
          <span style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem', color: 'var(--color-wood-light)' }}>
            Lokal & Langlebig
          </span>
          <h2 style={{ color: '#fff', marginTop: '1rem', marginBottom: '1.5rem' }}>Für Generationen gebaut.</h2>
          <p style={{ fontSize: '1.125rem', color: 'rgba(255,255,255,0.8)', marginBottom: '2rem' }}>
            AURA verwendet ausschließlich zertifiziertes, lokales Massivholz aus nachhaltiger Forstwirtschaft in der DACH-Region. 
          </p>
          <p style={{ fontSize: '1.125rem', color: 'rgba(255,255,255,0.8)', marginBottom: '3rem' }}>
            Das steck- und schraubbare Modulsystem kommt fast ohne Plastik aus und ist so konzipiert, dass es nicht nach einem Umzug kaputtgeht, sondern ein Leben lang bleibt.
          </p>
          
          <Button onClick={() => onNext('showroom')} variant="secondary" style={{ borderColor: 'var(--color-wood-light)', color: '#fff' }}>
            Komm uns besuchen
          </Button>
        </div>

        <div style={{ position: 'relative', height: '500px' }}>
          {/* Abstract forest / wood representation */}
          <div style={{ position: 'absolute', top: '10%', right: '10%', width: '60%', height: '80%', backgroundColor: 'var(--color-wood-medium)', borderRadius: '4px', opacity: 0.8 }}></div>
          <div style={{ position: 'absolute', top: '20%', right: '30%', width: '50%', height: '70%', backgroundColor: 'var(--color-wood-light)', borderRadius: '4px', opacity: 0.9 }}></div>
          <div style={{ position: 'absolute', top: '30%', right: '50%', width: '40%', height: '60%', backgroundColor: 'var(--color-bg-alt)', borderRadius: '4px', opacity: 1 }}></div>
        </div>

      </div>
    </div>
  );
};

export default EcoScreen;
