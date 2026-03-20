import React from 'react';

const DetailedShelf = ({ activeMood, config = { cols: 3, rows: 3 }, hasMemoryModule = false, woodTheme }) => {
  const theme = woodTheme || {
    dark: 'var(--color-wood-dark)',
    medium: 'var(--color-wood-medium)',
    light: 'var(--color-wood-light)',
    darker: '#6e4c33',
    shadow: '#8a6245'
  };
  // Mock data mapping moods to compartments
  const moodPositions = {
    entspannt: [0, 4], // Col 1 Row 1, Col 2 Row 2 etc (just examples)
    energetisch: [3, 7],
    nostalgisch: [1, 5],
    melancholisch: [8],
    party: [2, 6]
  };

  const getCompartmentStyle = (index, moodId) => {
    const isLit = activeMood && moodPositions[activeMood.id]?.includes(index);
    const hasLabel = moodId !== undefined;
    
    return {
      position: 'relative',
      backgroundColor: isLit ? theme.light : theme.dark,
      boxShadow: isLit 
        ? `inset 0 0 40px 10px ${activeMood?.color}80, inset 0 0 100px 20px rgba(255,255,255,0.2)` 
        : 'inset 0 10px 30px rgba(0,0,0,0.6)',
      border: `8px solid ${theme.medium}`,
      // Create a 3D effect on the border
      borderTopColor: theme.light,
      borderLeftColor: theme.medium,
      borderRightColor: theme.shadow,
      borderBottomColor: theme.darker,
      transition: 'all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'center',
      overflow: 'hidden'
    };
  };

  // Build a grid based on config
  const cells = Array.from({ length: config.cols * config.rows });

  // Map indexes to mood labels for the front edge
  const indexToMoodLabel = {
    0: { label: 'Entspannt', id: 'entspannt' },
    1: { label: 'Energetisch', id: 'energetisch' },
    2: { label: 'Nostalgisch', id: 'nostalgisch' },
    3: { label: 'Party', id: 'party' },
    4: { label: 'Energetisch', id: 'energetisch' },
    5: { label: 'Nostalgisch', id: 'nostalgisch' },
    6: { label: 'Melancholisch', id: 'melancholisch' },
    7: { label: 'Party', id: 'party' },
    8: { label: '', id: 'empty' },
  };

  return (
    <div style={{
      width: '100%',
      maxWidth: config.cols === 3 ? '1000px' : '600px',
      aspectRatio: `${config.cols} / ${config.rows}`,
      display: 'grid',
      gridTemplateColumns: `repeat(${config.cols}, 1fr)`,
      gap: '0', 
      backgroundColor: theme.dark,
      boxShadow: 'var(--shadow-lg), 0 30px 60px rgba(0,0,0,0.3)',
      borderRadius: '4px',
      padding: '12px',
      // Outer shelf border
      border: `16px solid ${theme.medium}`,
      borderTopColor: theme.light,
      borderLeftColor: theme.medium,
      borderRightColor: theme.shadow,
      borderBottomColor: theme.darker,
    }}>
      {cells.map((_, i) => {
        const moodInfo = indexToMoodLabel[i] || { label: '', id: '' };
        const isCurrentActive = activeMood && activeMood.id === moodInfo.id;
        
        return (
          <div key={i} style={getCompartmentStyle(i, moodInfo.id)}>
            
            {/* The back panel texture */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.1))',
              zIndex: 0
            }} />

            {/* If this is the designated memory module slot (e.g., bottom middle/right) */}
            {hasMemoryModule && i === (config.cols * config.rows - 1) ? (
              <div style={{
                position: 'absolute', inset: '10px',
                zIndex: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                background: 'radial-gradient(circle at center, rgba(255,200,100,0.2) 0%, transparent 70%)',
              }}>
                {/* Polaroid */}
                <div style={{
                  position: 'absolute',
                  width: '45%',
                  height: '75%',
                  backgroundColor: '#fff',
                  padding: '5%',
                  paddingBottom: '20%',
                  boxShadow: '0 5px 15px rgba(0,0,0,0.5)',
                  transform: 'rotate(-8deg) translateX(-20%)',
                  zIndex: 2,
                  display: 'flex',
                  flexDirection: 'column'
                }}>
                   <div style={{ flex: 1, backgroundColor: '#333', backgroundImage: 'linear-gradient(45deg, #444, #222)' }} />
                </div>

                {/* Concert Ticket */}
                <div style={{
                  position: 'absolute',
                  width: '60%',
                  height: '35%',
                  backgroundColor: 'var(--color-accent)',
                  color: '#fff',
                  boxShadow: '0 5px 15px rgba(0,0,0,0.5)',
                  transform: 'rotate(12deg) translateX(20%) translateY(40%)',
                  zIndex: 3,
                  display: 'flex',
                  padding: '5%',
                  fontFamily: 'monospace',
                  fontSize: '0.5rem',
                  borderLeft: '2px dashed rgba(255,255,255,0.5)'
                }}>
                   <div style={{ lineHeight: 1.2 }}>ADM 1<br/>LIVE '96</div>
                </div>

                {/* Warm little light */}
                <div style={{
                  position: 'absolute', bottom: '10%', right: '10%',
                  width: '10px', height: '10px',
                  backgroundColor: '#ffddaa',
                  borderRadius: '50%',
                  boxShadow: '0 0 20px 10px rgba(255,200,100,0.6)',
                  zIndex: 4
                }} />
              </div>
            ) : i % 2 === 0 && i !== 8 ? (
              <div style={{ zIndex: 1, display: 'flex', height: '80%', width: '90%', gap: '2px', paddingBottom: '2px' }}>
                {/* Stack of Vinyls */}
                {Array.from({length: 12}).map((_, j) => (
                  <div key={j} style={{
                    width: '6px',
                    height: '100%',
                    backgroundColor: j % 3 === 0 ? 'rgba(255,255,255,0.4)' : (isCurrentActive ? activeMood.color : 'rgba(0,0,0,0.8)'),
                    borderLeft: '1px solid rgba(255,255,255,0.1)',
                    transform: `rotate(${j === 11 ? '3deg' : '0'})`,
                    transformOrigin: 'bottom right',
                    transition: 'background-color 0.5s',
                    boxShadow: '-1px 0 2px rgba(0,0,0,0.5)'
                  }} />
                ))}
              </div>
            ) : null}

            {/* Simulated warm LED strip at the top-inner edge */}
            {isCurrentActive && (
              <div style={{
                position: 'absolute', top: 0, left: '10%', right: '10%',
                height: '5px',
                background: '#fff',
                boxShadow: `0 5px 30px 15px ${activeMood.color}, 0 0 60px 20px rgba(255,240,200,0.8)`,
                borderRadius: '50%',
                zIndex: 2,
                opacity: 0.9
              }} />
            )}

            {/* The front wood lip with the engraved label */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              height: '40px',
              backgroundColor: theme.medium,
              borderTop: `2px solid ${theme.light}`,
              zIndex: 3,
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              boxShadow: '0 -2px 5px rgba(0,0,0,0.3)',
              color: isCurrentActive ? activeMood?.color : 'rgba(255,255,255,0.5)',
              textShadow: isCurrentActive ? `0 0 10px ${activeMood.color}` : '1px 1px 2px rgba(0,0,0,0.8)',
              fontFamily: 'var(--font-serif)',
              fontSize: '1.1rem',
              fontWeight: 600,
              letterSpacing: '0.05em',
              transition: 'all 0.5s ease'
            }}>
              {moodInfo.label}
            </div>

          </div>
        );
      })}
    </div>
  );
};

export default DetailedShelf;
