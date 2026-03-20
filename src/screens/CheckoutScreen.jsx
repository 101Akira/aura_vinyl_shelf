import React, { useState } from 'react';
import Button from '../components/Button';

const CheckoutScreen = ({ onNext }) => {
  const [ordered, setOrdered] = useState(false);

  if (ordered) {
    return (
      <div className="section animate-fade-in" style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <div className="container">
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
          <h2>Willkommen bei AURA.</h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
            Deine Bestellung ist eingegangen. Du nimmst automatisch an der Verlosung für die 2 Premium-Konzertkarten teil. Wir melden uns in Kürze mit den Details zur Lieferung.
          </p>
          <Button onClick={() => onNext('hero')} variant="secondary">
            Zurück zum Start
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="section animate-fade-in" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)', gap: '4rem', alignItems: 'center' }}>
        
        <div style={{ padding: '3rem', backgroundColor: 'var(--color-wood-dark)', color: '#fff', borderRadius: 'var(--radius-lg)' }}>
           <h3 style={{ color: '#fff', marginBottom: '1rem' }}>Dein AURA</h3>
           <hr style={{ borderColor: 'rgba(255,255,255,0.2)', margin: '1rem 0' }}/>
           <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'rgba(255,255,255,0.9)' }}>
             <span>AURA Basis-Modul 3x2</span>
             <span>649,00 €</span>
           </div>
           <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'rgba(255,255,255,0.9)' }}>
             <span>Holzart: Nussbaum</span>
             <span>+ 120,00 €</span>
           </div>
           <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'rgba(255,255,255,0.9)' }}>
             <span>Erinnerungs-Modul</span>
             <span>+ 49,00 €</span>
           </div>
           <hr style={{ borderColor: 'rgba(255,255,255,0.2)', margin: '1rem 0' }}/>
           <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 600 }}>
             <span>Gesamt</span>
             <span>818,00 €</span>
           </div>
        </div>

        <div>
          <span style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem', color: 'var(--color-wood-medium)' }}>
            Gründer-Aktion
          </span>
          <h2 style={{ marginTop: '1rem', marginBottom: '1.5rem' }}>Erhalte dein AURA. <br/>Und erlebe Live-Musik.</h2>
          
          <div style={{ 
            backgroundColor: 'var(--color-bg-alt)', 
            padding: '2rem', 
            borderRadius: 'var(--radius-md)',
            borderLeft: '4px solid var(--color-accent)',
            marginBottom: '3rem'
          }}>
            <h4 style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              🎫 Ticket-Gewinnspiel
            </h4>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
              Die ersten 100 Vorbesteller haben die Chance, 2 Premium-Tickets für ein Konzert ihrer Wahl (in Deutschland/Österreich) im Wert von bis zu 300€ zu gewinnen. Damit das nächste AURA-Erinnerungsfach direkt gefüllt ist.
            </p>
          </div>

          <Button onClick={() => setOrdered(true)} style={{ width: '100%', fontSize: '1.125rem', padding: '1.25rem' }}>
            Jetzt zahlungspflichtig vorbestellen
          </Button>

        </div>

      </div>
    </div>
  );
};

export default CheckoutScreen;
