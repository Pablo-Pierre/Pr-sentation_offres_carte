// ============================================
// SPLASH SCREEN - Écran d'accueil immersif
// ============================================

function SplashScreen({ onEnter }) {
  const [visible, setVisible] = React.useState(true);
  const [exiting, setExiting] = React.useState(false);
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMouse = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  const handleEnter = () => {
    setExiting(true);
    setTimeout(() => {
      setVisible(false);
      onEnter();
    }, 1200);
  };

  if (!visible) return null;

  return (
    <div className="splash-container" style={{
      opacity: exiting ? 0 : 1,
      transform: exiting ? 'scale(1.1)' : 'scale(1)',
      transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
    }}>
      {/* Particules d'arrière-plan */}
      <div style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}>
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} className="particle" style={{
            width: Math.random() * 4 + 1 + 'px',
            height: Math.random() * 4 + 1 + 'px',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            opacity: Math.random() * 0.5 + 0.1,
            animation: `float ${Math.random() * 5 + 3}s ease-in-out infinite`,
            animationDelay: Math.random() * 5 + 's',
          }} />
        ))}
      </div>

      {/* Contenu */}
      <div style={{
        transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
        transition: 'transform 0.3s ease-out',
        textAlign: 'center',
        zIndex: 2,
      }}>
        {/* Icône centrale */}
        <div style={{
          width: 80,
          height: 80,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2rem',
          margin: '0 auto 2rem',
          boxShadow: '0 0 60px rgba(59,130,246,0.3)',
          animation: 'glow-pulse 3s ease-in-out infinite',
        }}>
          🗺️
        </div>

        <h1 className="splash-title">
          L'écosystème numérique<br />
          des organismes de formation
        </h1>

        <p className="splash-subtitle">
          Explorez nos solutions en parcourant une carte interactive.
        </p>

        <button className="enter-btn" onClick={handleEnter}>
          <span style={{ position: 'relative', zIndex: 1 }}>
            Entrer sur la carte
          </span>
        </button>
      </div>

      {/* Indicateur de scroll */}
      <div style={{
        position: 'absolute',
        bottom: '3rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        opacity: 0.4,
        animation: 'float 2s ease-in-out infinite',
      }}>
        <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          Découvrir
        </span>
        <div style={{
          width: 1,
          height: 30,
          background: 'linear-gradient(180deg, rgba(255,255,255,0.5), transparent)',
        }} />
      </div>
    </div>
  );
}