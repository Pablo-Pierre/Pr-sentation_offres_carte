// ============================================
// TERRITOIRE PYRAMID - Quartier Technologique
// ============================================

function TerritoryPyramid({ onInfoClick }) {
  const config = CONFIG.territories.pyramid;

  return (
    <div className="pyramid-container" style={{
      left: config.position.x,
      top: config.position.y,
    }}>
      {/* Terrain */}
      <div className="pyramid-terrain" style={{
        width: 500,
        height: 500,
        left: -250,
        top: -250,
        background: 'radial-gradient(ellipse at center, rgba(6, 78, 131, 0.3), rgba(6, 78, 131, 0.1), transparent)',
        border: '1px solid rgba(59, 130, 246, 0.1)',
      }} />

      {/* Data center central */}
      <div style={{
        position: 'absolute',
        left: -60,
        top: -60,
        width: 120,
        height: 120,
        background: 'radial-gradient(circle, rgba(59,130,246,0.15), transparent)',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid rgba(59,130,246,0.2)',
        animation: 'glow-pulse 3s ease-in-out infinite',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>🖥️</div>
          <div style={{ fontSize: '0.7rem', opacity: 0.7, fontFamily: "'Space Grotesk', sans-serif" }}>DATA CENTER</div>
        </div>
      </div>

      {/* Bâtiments */}
      {config.buildings.map((building, index) => (
        <div
          key={building.id}
          className="pyramid-building"
          style={{
            left: building.x - 50,
            top: building.y - 50,
            width: 100,
            height: 100,
            animationDelay: `${index * 0.1}s`,
          }}
          onClick={() => onInfoClick({
            title: building.label,
            icon: building.icon,
            subtitle: config.name,
            description: building.info,
            color: config.color,
          })}
        >
          <div className="icon">{building.icon}</div>
          <div>{building.label}</div>
        </div>
      ))}

      {/* Flux de données animés */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 100;
        return (
          <div key={`flow-${i}`} className="data-flow" style={{
            left: Math.cos(angle) * radius - 2,
            top: Math.sin(angle) * radius - 2,
            animationDelay: `${i * 0.5}s`,
          }} />
        );
      })}

      {/* Lignes de connexion */}
      <svg style={{
        position: 'absolute',
        left: -200,
        top: -200,
        width: 400,
        height: 400,
        pointerEvents: 'none',
        opacity: 0.15,
      }}>
        <line x1="0" y1="0" x2="-80" y2="-40" stroke="#3b82f6" strokeWidth="1" />
        <line x1="0" y1="0" x2="80" y2="-40" stroke="#3b82f6" strokeWidth="1" />
        <line x1="0" y1="0" x2="80" y2="40" stroke="#3b82f6" strokeWidth="1" />
        <line x1="0" y1="0" x2="0" y2="80" stroke="#3b82f6" strokeWidth="1" />
        <line x1="0" y1="0" x2="-80" y2="40" stroke="#3b82f6" strokeWidth="1" />
        <line x1="0" y1="0" x2="-80" y2="-40" stroke="#3b82f6" strokeWidth="1" />
      </svg>

      {/* Label du territoire */}
      <div style={{
        position: 'absolute',
        top: -180,
        left: '50%',
        transform: 'translateX(-50%)',
        textAlign: 'center',
        fontFamily: "'Space Grotesk', sans-serif",
      }}>
        <div style={{
          fontSize: '1.2rem',
          fontWeight: 700,
          color: '#3b82f6',
          letterSpacing: '0.15em',
          textShadow: '0 0 20px rgba(59,130,246,0.5)',
        }}>
          PYRAMID
        </div>
        <div style={{
          fontSize: '0.7rem',
          opacity: 0.5,
          fontWeight: 300,
          marginTop: '0.25rem',
        }}>
          QUARTIER TECHNOLOGIQUE
        </div>
      </div>
    </div>
  );
}