import React from 'react';
import Button from '../components/Button';
import DetailedShelf from '../components/DetailedShelf';

const SmartScreen = ({ onNext }) => {
  return (
    <div className="section animate-fade-in" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(400px, 1fr)', gap: '4rem', alignItems: 'center' }}>
        
        <div>
          <span style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
            Smart Experience
          </span>
          <h2 style={{ marginTop: '1rem', marginBottom: '2rem' }}>Analoges Gefühl. Digitale Tiefe.</h2>
          
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontFamily: 'var(--font-sans)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#1DB954' }}>●</span> Mood Sync
            </h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', lineHeight: 1.6 }}>
              Tippe mit dem Smartphone an dein "Nostalgisch"-Fach. AURA öffnet nahtlos deine passend verknüpfte Playlist oder startet das aktuelle Album.
            </p>
          </div>

          <div style={{ marginBottom: '3rem' }}>
             <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontFamily: 'var(--font-sans)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>🎵</span> Integriertes System
            </h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', lineHeight: 1.6 }}>
              Optional bestellbar: AURA bietet ein perfekt eingepasstes Receiver- & Plattenspieler-Modul. 
              Es verbindet sich kabellos mit deinen Speakern und fügt sich nahtlos in die Ästhetik der Holzfächer ein.
            </p>
          </div>

          <Button onClick={() => onNext('eco')}>
            Unsere Nachhaltigkeit
          </Button>
        </div>

        {/* Visualizer */}
        <div style={{ 
          position: 'relative', 
          backgroundColor: 'var(--color-bg-alt)', 
          padding: '4rem 2rem 2rem 2rem', 
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          boxShadow: 'inset 0 0 50px rgba(0,0,0,0.02)'
        }}>
           
           {/* CSS Record Player & Receiver on top */}
           <div style={{ 
             width: '320px', 
             height: '60px', 
             position: 'relative',
             marginBottom: '-16px', // Overlaps top border of shelf slightly
             zIndex: 10,
             display: 'flex',
             alignItems: 'flex-end',
             justifyContent: 'center'
           }}>
              {/* Receiver Box next to it */}
               <div style={{
                width: '70px', height: '22px',
                backgroundColor: '#111',
                boxShadow: '0 -2px 10px rgba(0,0,0,0.5)',
                marginRight: '15px',
                position: 'relative',
                borderRadius: '2px',
                display: 'flex',
                alignItems: 'center',
                paddingLeft: '6px'
              }}>
                 {/* Glowing Smart LED */}
                 <div style={{ 
                   width: '6px', height: '6px', backgroundColor: '#1DB954', borderRadius: '50%',
                   boxShadow: '0 0 10px 2px #1DB954'
                 }} />
              </div>

              {/* Record Player Plinth */}
              <div style={{
                width: '210px', height: '18px',
                backgroundColor: '#222',
                boxShadow: '0 -2px 10px rgba(0,0,0,0.5)',
                position: 'relative',
                borderBottom: '2px solid #000',
                borderRadius: '2px'
              }}>
                 {/* Platter edge */}
                 <div style={{ position: 'absolute', bottom: '18px', left: '10px', width: '140px', height: '6px', backgroundColor: '#111', borderRadius: '2px 2px 0 0' }} />
                 {/* Tonearm base */}
                 <div style={{ position: 'absolute', bottom: '18px', right: '20px', width: '15px', height: '10px', backgroundColor: '#444', borderRadius: '2px' }} />
                 {/* Dust cover */}
                 <div style={{ 
                   position: 'absolute', bottom: '18px', left: 0, width: '100%', height: '40px', 
                   backgroundColor: 'rgba(255,255,255,0.05)', 
                   border: '1px solid rgba(255,255,255,0.2)',
                   borderBottom: 'none',
                   borderRadius: '4px 4px 0 0',
                   backdropFilter: 'blur(3px)'
                 }} />
              </div>
           </div>

           {/* The Detailed Shelf Below the Turntable */}
           <DetailedShelf config={{ cols: 2, rows: 2 }} />

           {/* Floating phone to signify Spotify/App smart sync */}
           <div style={{
             position: 'absolute',
             bottom: '-10px',
             left: '-30px',
             width: '90px',
             height: '180px',
             backgroundColor: '#1a1a1a',
             borderRadius: '16px',
             border: '3px solid #444',
             boxShadow: '10px 15px 40px rgba(0,0,0,0.5)',
             transform: 'rotate(-10deg)',
             display: 'flex',
             flexDirection: 'column',
             alignItems: 'center',
             paddingTop: '10px',
             zIndex: 20
           }}>
              {/* Screen Content */}
              <div style={{ width: '85%', height: '88%', backgroundColor: '#000', borderRadius: '8px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                 {/* Spotify UI vibe mockup */}
                 <div style={{ width: '100%', height: '55%', background: 'linear-gradient(to bottom, #1DB954, rgba(0,0,0,0))' }} />
                 <div style={{ width: '45px', height: '45px', backgroundColor: '#222', borderRadius: '50%', marginTop: '-25px', boxShadow: '0 5px 15px rgba(0,0,0,0.5)', border: '2px solid #555' }} />
                 <div style={{ width: '60%', height: '5px', backgroundColor: '#fff', opacity: 0.9, borderRadius: '3px', marginTop: '12px' }} />
                 <div style={{ width: '40%', height: '4px', backgroundColor: '#fff', opacity: 0.5, borderRadius: '2px', marginTop: '8px' }} />
              </div>
           </div>

        </div>

      </div>
    </div>
  );
};

export default SmartScreen;
