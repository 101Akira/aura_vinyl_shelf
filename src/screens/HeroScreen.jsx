import React from 'react';
import Button from '../components/Button';

const HeroScreen = ({ onNext }) => {
  return (
    <div className="section animate-fade-in" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      padding: '0 2rem'
    }}>
      <span style={{ 
        textTransform: 'uppercase', 
        letterSpacing: '0.15em', 
        fontSize: '0.875rem', 
        color: 'var(--color-wood-medium)',
        marginBottom: '1rem',
        display: 'block'
      }}>
        Das modulare Vinyl-Regal
      </span>
      
      <h1 style={{ 
        maxWidth: '800px', 
        margin: '0 auto 2rem auto',
        color: 'var(--color-text-primary)'
      }}>
        Spüre deine Musik.<br/>Entdecke AURA.
      </h1>
      
      <p style={{ 
        fontSize: '1.25rem', 
        color: 'var(--color-text-secondary)', 
        marginBottom: '4rem',
        maxWidth: '600px',
        margin: '0 auto 4rem auto',
        lineHeight: 1.8
      }}>
        Sortiere deine Vinyls nicht nach Alphabet, sondern nach Gefühl. Ein Möbelstück, das Erinnerungen bewahrt und Emotionen Raum gibt.
      </p>
      
      <div style={{
          position: 'relative',
          width: '100%',
          maxWidth: '900px',
          backgroundColor: 'var(--color-bg-alt)',
          borderRadius: 'var(--radius-lg)',
          marginBottom: '4rem',
          boxShadow: 'var(--shadow-md)',
          overflow: 'hidden',
          lineHeight: 0
      }}>
          <img 
            src="/shelf.jpg" 
            alt="AURA Vinyl Shelf Concept" 
            style={{ width: '100%', height: 'auto', display: 'block' }} 
          />
      </div>

      <Button onClick={() => onNext('overview')}>
        Konzept erleben
      </Button>
    </div>
  );
};

export default HeroScreen;
