// ============================================
// TERRITOIRE DELIBERATA - Conseil & Stratégie
// ============================================

function TerritoryDeliberata({ onInfoClick, focusedStep, onStepFocus }) {
  const config = CONFIG.territories.deliberata;
  
  return (
    <div className="deliberata-container" style={{
      left: config.position.x,
      top: config.position.y,
    }}>
      {/* Terrain */}
      <div style={{
        position: 'absolute',
        width: 600,
        height: 700,
        left: -300,
        top: -350,
        background: 'radial-gradient(ellipse at center, rgba(30, 27, 75, 0.4), rgba(30, 27, 75, 0.1), transparent)',
        borderRadius: '50%',
        border: '1px solid rgba(139, 92, 246, 0.1)',
        pointerEvents: 'none',
      }} />

      {/* Campus visuel */}
      <div style={{
        position: 'absolute',
        left: -180,
        top: -250,
        width: 360,
        height: 360,
        borderRadius: '50%',
        border: '1px dashed rgba(139, 92, 246, 0.08)',
        pointerEvents: 'none',
        animation: 'rotate-slow 60s linear infinite',
      }} />
      
      <div style={{
        position: 'absolute',
        left: -120,
        top: -190,
        width: 240,
        height: 240,
        borderRadius: '50%',
        border: '1px dashed rgba(139, 92, 246, 0.06)',
        pointerEvents: 'none',
        animation: 'rotate-slow 40s linear infinite reverse',
      }} />

      {/* Étapes */}
      {config.steps.map((step, index) => {
        const angle = (index / config.steps.length) * Math.PI * 2 - Math.PI / 2;
        const radius = 180;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const isFocused = focusedStep === step.id;

        return (
          <React.Fragment key={step.id}>
            {/* Connecteur */}
            {index > 0 && (
              <div className="deliberata-connector" style={{
                left: Math.cos((index - 0.5) / config.steps.length * Math.PI * 2 - Math.PI / 2) * radius - 1.5,
                top: Math.sin((index - 0.5) / config.steps.length * Math.PI * 2 - Math.PI / 2) * radius - 50,
                height: 100,
                transform: `rotate(${(angle + Math.PI / 2) * 180 / Math.PI}deg)`,
                transformOrigin: 'top center',
              }} />
            )}
            
            {/* Étape */}
            <div
              className="deliberata-step"
              style={{
                left: x - 50,
                top: y - 50,
                transform: isFocused ? 'scale(1.3)' : 'scale(1)',
                borderColor: isFocused ? 'rgba(139, 92, 246, 0.6)' : 'rgba(139, 92, 246, 0.2)',
                boxShadow: isFocused ? '0 0 40px rgba(139, 92, 246, 0.4)' : 'none',
              }}
              onClick={() => {
                onStepFocus(step.id);
                onInfoClick({
                  title: step.label,
                  icon: step.icon,
                  subtitle: config.name,
                  description: step.info,
                  color: config.color,
                });
              }}
            >
              <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>
                {step.icon}
              </div>
              <div>{step.label}</div>
            </div>
          </React.Fragment>
        );
      })}

      {/* Label du territoire */}
      <div style={{
        position: 'absolute',
        top: -320,
        left: '50%',
        transform: 'translateX(-50%)',
        textAlign: 'center',
        fontFamily: "'Space Grotesk', sans-serif",
      }}>
        <div style={{
          fontSize: '1.2rem',
          fontWeight: 700,
          color: '#8b5cf6',
          letterSpacing: '0.15em',
          textShadow: '0 0 20px rgba(139,92,246,0.5)',
        }}>
          DELIBERATA
        </div>
        <div style={{
          fontSize: '0.7rem',
          opacity: 0.5,
          fontWeight: 300,
          marginTop: '0.25rem',
        }}>
          CONSEIL & STRATÉGIE
        </div>
      </div>
    </div>
  );
}