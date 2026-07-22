// ============================================
// TERRITOIRE CAPSULE NOMADE - Nature & Détente
// ============================================

function TerritoryCapsule({ onInfoClick }) {
  const config = CONFIG.territories.capsule;

  const areaPositions = [
    { x: -120, y: -80 },
    { x: 120, y: -60 },
    { x: -80, y: 120 },
    { x: 100, y: 100 },
  ];

  return (
    <div className="capsule-container" style={{
      left: config.position.x,
      top: config.position.y,
    }}>
      {/* Terrain naturel */}
      <div style={{
        position: 'absolute',
        width: 500,
        height: 500,
        left: -250,
        top: -250,
        background: 'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.2), rgba(16, 185, 129, 0.05), transparent)',
        borderRadius: '50%',
        border: '1px solid rgba(16, 185, 129, 0.1)',
        pointerEvents: 'none',
      }} />

      {/* Éléments naturels décoratifs */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const radius = 150 + Math.sin(i * 1.5) * 30;
        return (
          <div key={`nature-${i}`} style={{
            position: 'absolute',
            left: Math.cos(angle) * radius - 8,
            top: Math.sin(angle) * radius - 12,
            fontSize: '1.2rem',
            opacity: 0.3,
            animation: `float-slow ${3 + Math.random() * 2}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
          }}>
            {['🌴', '🌺', '🌻', '🌿', '🍃', '🌸'][i]}
          </div>
        );
      })}

      {/* Point central - lieu de rassemblement */}
      <div style={{
        position: 'absolute',
        left: -40,
        top: -40,
        width: 80,
        height: 80,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(16,185,129,0.2), transparent)',
        border: '1px solid rgba(16,185,129,0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        animation: 'glow-pulse-green 3s ease-in-out infinite',
      }}>
        <span style={{ fontSize: '2rem' }}>🏕️</span>
      </div>

      {/* Zones cliquables */}
      {config.areas.map((area, index) => {
        const pos = areaPositions[index] || { x: 0, y: 0 };
        return (
          <div
            key={area.id}
            className="capsule-area"
            style={{
              left: pos.x - 60,
              top: pos.y - 60,
              width: 120,
              height: 120,
            }}
            onClick={() => onInfoClick({
              title: area.label,
              icon: area.icon,
              subtitle: config.name,
              description: area.info,
              color: config.color,
            })}
          >
            <div className="icon">{area.icon}</div>
            <div style={{ fontSize: '0.7rem', lineHeight: 1.2 }}>
              {area.label.replace(' ', '<br/>')}
            </div>
          </div>
        );
      })}

      {/* Label du territoire */}
      <div style={{
        position: 'absolute',
        top: -200,
        left: '50%',
        transform: 'translateX(-50%)',
        textAlign: 'center',
        fontFamily: "'Space Grotesk', sans-serif",
      }}>
        <div style={{
          fontSize: '1.2rem',
          fontWeight: 700,
          color: '#10b981',
          letterSpacing: '0.15em',
          textShadow: '0 0 20px rgba(16,185,129,0.5)',
        }}>
          CAPSULE NOMADE
        </div>
        <div style={{
          fontSize: '0.7rem',
          opacity: 0.5,
          fontWeight: 300,
          marginTop: '0.25rem',
        }}>
          SÉMINAIRES & ÉVÉNEMENTS
        </div>
      </div>
    </div>
  );
}