import React from 'react';
import Button from '../components/Button';

const MemoryScreen = ({ onNext }) => {
  return (
    <div className="section animate-fade-in" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        
        <div style={{ 
          height: '600px', 
          backgroundColor: 'var(--color-bg-alt)',
          borderRadius: 'var(--radius-lg)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: 'var(--shadow-sm)'
        }}>
           <div style={{
             width: '80%', height: '80%', 
             backgroundColor: 'var(--color-wood-dark)',
             borderRadius: 'var(--radius-md)',
             position: 'relative',
             boxShadow: 'inset 0 20px 50px rgba(0,0,0,0.8), 0 20px 40px rgba(0,0,0,0.2)',
             border: '16px solid var(--color-wood-medium)',
             borderTopColor: 'var(--color-wood-light)',
             borderBottomColor: '#5c4033',
             borderRightColor: '#6e4c33',
             borderLeftColor: 'var(--color-wood-medium)',
           }}>
              {/* Warm Backlight */}
              <div style={{
                position: 'absolute', top: '10%', left: '10%', right: '10%', bottom: '10%',
                background: 'radial-gradient(circle at center, rgba(255,200,100,0.25) 0%, transparent 70%)',
                zIndex: 0
              }} />

              {/* A Polaroid Photo */}
              <div style={{
                position: 'absolute', top: '15%', left: '15%',
                width: '160px', height: '190px',
                backgroundColor: '#fff',
                padding: '12px',
                paddingBottom: '40px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                transform: 'rotate(-6deg)',
                display: 'flex', justifyContent: 'center', alignItems: 'center',
                zIndex: 2,
                transition: 'transform 0.3s ease',
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'rotate(-2deg) scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'rotate(-6deg) scale(1)'}
              >
                 <div style={{ width: '100%', height: '100%', backgroundColor: '#222', backgroundImage: 'url(https://images.unsplash.com/photo-1493225457124-b3ef50f4a8e5?auto=format&fit=crop&q=80&w=200)', backgroundSize: 'cover' }}></div>
                 <div style={{ position: 'absolute', bottom: '12px', fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: '#555', transform: 'rotate(-2deg)' }}>Summer '19</div>
              </div>
              
              {/* Concert Ticket */}
              <div style={{
                position: 'absolute', top: '45%', right: '5%',
                width: '220px', height: '80px',
                backgroundColor: 'var(--color-accent)',
                color: '#fff',
                padding: '12px 20px',
                boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
                transform: 'rotate(12deg)',
                fontFamily: 'monospace',
                fontSize: '0.9rem',
                borderLeft: '4px dashed rgba(255,255,255,0.6)',
                zIndex: 3,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                transition: 'transform 0.3s ease',
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'rotate(8deg) scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'rotate(12deg) scale(1)'}
              >
                <div style={{ opacity: 0.8, fontSize: '0.7rem', letterSpacing: '0.1em' }}>GENERAL ADMISSION</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '4px 0' }}>OASIS LIVE '96</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.8, fontSize: '0.7rem' }}>
                  <span>KNEBWORTH</span>
                  <span>AUG 10</span>
                </div>
              </div>

               {/* A Vinyl Peek */}
               <div style={{
                position: 'absolute', bottom: '-20px', left: '30%',
                width: '220px', height: '220px',
                backgroundColor: '#111',
                borderRadius: '50%',
                boxShadow: '0 15px 30px rgba(0,0,0,0.6)',
                display: 'flex', justifyContent: 'center', alignItems: 'center',
                zIndex: 1,
                border: '1px solid #333',
                background: 'repeating-radial-gradient(#111, #111 2px, #222 3px, #111 4px)'
              }}>
                 <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--color-accent)', border: '2px solid #000' }}></div>
              </div>
           </div>
        </div>

        <div>
          <span style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem', color: 'var(--color-wood-medium)' }}>
            Mehr als Vinyl
          </span>
          <h2 style={{ marginTop: '1rem', marginBottom: '1.5rem' }}>Mach das AURA zu deinem Museum.</h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
            Das integrierte Erinnerungs-Modul bietet Platz für das, was deine Musikgeschichte ausmacht: 
            Konzerttickets alter Helden, getrocknete Blumen vom Festival oder das Polaroidfoto eures ersten gemeinsamen Konzerts.
          </p>
          <p style={{ fontSize: '1.125rem', color: 'var(--color-text-secondary)', marginBottom: '3rem' }}>
            AURA trennt nicht zwischen Musik und Leben. Es verbindet beides.
          </p>

          <Button onClick={() => onNext('smart')}>
            Digitale Features entdecken
          </Button>
        </div>

      </div>
    </div>
  );
};

export default MemoryScreen;
