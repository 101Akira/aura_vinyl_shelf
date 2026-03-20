import React from 'react';

const Button = ({ children, variant = 'primary', onClick, style }) => {
  const baseStyle = {
    padding: '1rem 2.5rem',
    borderRadius: 'var(--radius-sm)',
    fontSize: '1rem',
    cursor: 'pointer',
    fontFamily: 'var(--font-sans)',
    transition: 'all 0.3s ease',
    border: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    letterSpacing: '0.05em',
    ...style
  };

  const variants = {
    primary: {
      backgroundColor: 'var(--color-text-primary)',
      color: '#fff',
      boxShadow: 'var(--shadow-md)',
    },
    secondary: {
      backgroundColor: 'transparent',
      color: 'var(--color-text-primary)',
      border: '1px solid var(--color-text-primary)',
    },
    ghost: {
      backgroundColor: 'transparent',
      color: 'var(--color-text-secondary)',
      padding: '0.5rem 1rem',
    }
  };

  const currentStyle = { ...baseStyle, ...variants[variant] };

  return (
    <button 
      style={currentStyle} 
      onClick={onClick}
      onMouseOver={(e) => {
        if (variant === 'primary') {
          e.currentTarget.style.backgroundColor = 'var(--color-wood-dark)';
        } else if (variant === 'secondary') {
          e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.05)';
        } else if (variant === 'ghost') {
          e.currentTarget.style.color = 'var(--color-text-primary)';
        }
      }}
      onMouseOut={(e) => {
        if (variant === 'primary') {
          e.currentTarget.style.backgroundColor = 'var(--color-text-primary)';
        } else if (variant === 'secondary') {
          e.currentTarget.style.backgroundColor = 'transparent';
        } else if (variant === 'ghost') {
          e.currentTarget.style.color = 'var(--color-text-secondary)';
        }
      }}
    >
      {children}
    </button>
  );
};

export default Button;
