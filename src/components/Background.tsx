import React from 'react';

export function Background() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Gradient background */}
      <div className="absolute inset-0 gradient-bg" />
      
      {/* Hex pattern overlay */}
      <div className="absolute inset-0 hex-pattern opacity-50" />
      
      {/* Circuit pattern */}
      <div className="absolute inset-0 circuit-pattern" />
      
      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            width: `${Math.random() * 6 + 2}px`,
            height: `${Math.random() * 6 + 2}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: i % 3 === 0 
              ? 'rgba(158, 127, 255, 0.6)' 
              : i % 3 === 1 
                ? 'rgba(56, 189, 248, 0.6)' 
                : 'rgba(244, 114, 182, 0.6)',
            animationDelay: `${Math.random() * 20}s`,
            animationDuration: `${15 + Math.random() * 10}s`
          }}
        />
      ))}
      
      {/* Glowing orbs */}
      <div 
        className="absolute w-96 h-96 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(158, 127, 255, 0.4) 0%, transparent 70%)',
          top: '10%',
          left: '10%',
          filter: 'blur(60px)'
        }}
      />
      <div 
        className="absolute w-80 h-80 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.4) 0%, transparent 70%)',
          bottom: '20%',
          right: '15%',
          filter: 'blur(60px)'
        }}
      />
      <div 
        className="absolute w-64 h-64 rounded-full opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(244, 114, 182, 0.4) 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(50px)'
        }}
      />
      
      {/* Data streams */}
      {[...Array(5)].map((_, i) => (
        <div
          key={`stream-${i}`}
          className="absolute w-px data-stream"
          style={{
            height: '200px',
            left: `${15 + i * 20}%`,
            background: 'linear-gradient(to bottom, transparent, rgba(158, 127, 255, 0.3), transparent)',
            animationDelay: `${i * 1.5}s`
          }}
        />
      ))}
    </div>
  );
}
