// ============================================
// PARTICLES - Particules d'ambiance
// ============================================

function Particles({ count = 40, colors = ['#3b82f6', '#8b5cf6', '#10b981', '#06b6d4', '#ffffff'] }) {
  const particles = React.useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 0.3 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 5,
      opacity: Math.random() * 0.4 + 0.1,
      drift: (Math.random() - 0.5) * 100,
    }));
  }, [count, colors]);

  return (
    <div className="particles-container">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            opacity: p.opacity,
            animation: `float ${3 / p.speed}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}