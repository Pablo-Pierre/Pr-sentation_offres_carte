// ============================================
// INTERACTIVE MAP - Carte interactive principale
// ============================================

function InteractiveMap({ onTerritoryClick }) {
  const [viewState, setViewState] = React.useState({
    x: 0,
    y: 0,
    scale: 1,
    targetX: 0,
    targetY: 0,
    targetScale: 1,
  });
  const [isDragging, setIsDragging] = React.useState(false);
  const [dragStart, setDragStart] = React.useState({ x: 0, y: 0 });
  const [focusedStep, setFocusedStep] = React.useState(null);
  const [showMiniMap, setShowMiniMap] = React.useState(true);
  const [entering, setEntering] = React.useState(true);

  const worldWidth = CONFIG.world.width;
  const worldHeight = CONFIG.world.height;
  const centerX = CONFIG.center.x;
  const centerY = CONFIG.center.y;

  // Animation d'entrée
  React.useEffect(() => {
    const timer = setTimeout(() => setEntering(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Animation fluide de la caméra
  React.useEffect(() => {
    let animFrame;
    const animate = () => {
      setViewState(prev => {
        const dx = prev.targetX - prev.x;
        const dy = prev.targetY - prev.y;
        const ds = prev.targetScale - prev.scale;
        
        if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1 && Math.abs(ds) < 0.001) {
          return prev;
        }

        return {
          ...prev,
          x: prev.x + dx * 0.08,
          y: prev.y + dy * 0.08,
          scale: prev.scale + ds * 0.08,
        };
      });
      animFrame = requestAnimationFrame(animate);
    };
    animFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrame);
  }, []);

  // Centrer la vue initiale
  React.useEffect(() => {
    const centerView = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setViewState(prev => ({
        ...prev,
        targetX: -(centerX - w / 2),
        targetY: -(centerY - h / 2),
        targetScale: 1,
      }));
    };
    centerView();
    window.addEventListener('resize', centerView);
    return () => window.removeEventListener('resize', centerView);
  }, [centerX, centerY]);

  // Navigation vers un territoire
  const navigateTo = React.useCallback((territoryId) => {
    const territory = CONFIG.territories[territoryId];
    if (!territory) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const targetScale = 1.8;
    const tx = -(territory.position.x - w / 2 / targetScale);
    const ty = -(territory.position.y - h / 2 / targetScale);

    setViewState(prev => ({
      ...prev,
      targetX: tx,
      targetY: ty,
      targetScale: targetScale,
    }));

    if (onTerritoryClick) {
      onTerritoryClick(territoryId);
    }
  }, [onTerritoryClick]);

  // Retour au centre
  const goToCenter = React.useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    setViewState(prev => ({
      ...prev,
      targetX: -(centerX - w / 2),
      targetY: -(centerY - h / 2),
      targetScale: 1,
    }));
    setFocusedStep(null);
  }, [centerX, centerY]);

  // Zoom
  const zoomIn = React.useCallback(() => {
    setViewState(prev => ({
      ...prev,
      targetScale: Math.min(prev.targetScale * 1.3, 4),
    }));
  }, []);

  const zoomOut = React.useCallback(() => {
    setViewState(prev => ({
      ...prev,
      targetScale: Math.max(prev.targetScale / 1.3, 0.5),
    }));
  }, []);

  // Drag
  const handleMouseDown = React.useCallback((e) => {
    if (e.target.closest('.pyramid-building') || 
        e.target.closest('.deliberata-step') || 
        e.target.closest('.capsule-area') ||
        e.target.closest('.center-pin')) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - viewState.x, y: e.clientY - viewState.y });
  }, [viewState.x, viewState.y]);

  const handleMouseMove = React.useCallback((e) => {
    if (!isDragging) return;
    setViewState(prev => ({
      ...prev,
      targetX: e.clientX - dragStart.x,
      targetY: e.clientY - dragStart.y,
    }));
  }, [isDragging, dragStart]);

  const handleMouseUp = React.useCallback(() => {
    setIsDragging(false);
  }, []);

  // Wheel zoom
  const handleWheel = React.useCallback((e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setViewState(prev => ({
      ...prev,
      targetScale: Math.max(0.5, Math.min(4, prev.targetScale * delta)),
    }));
  }, []);

  // Info click handler
  const handleInfoClick = React.useCallback((info) => {
    // This will be handled by the parent via a custom event
    const event = new CustomEvent('showInfo', { detail: info });
    window.dispatchEvent(event);
  }, []);

  // Handle step focus for Deliberata
  const handleStepFocus = React.useCallback((stepId) => {
    setFocusedStep(stepId);
  }, []);

  const transformStyle = {
    transform: `translate(${viewState.x}px, ${viewState.y}px) scale(${viewState.scale})`,
  };

  return (
    <div
      className="map-container"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
    >
      {/* Viewport */}
      <div className="map-viewport" style={transformStyle}>
        <div className="map-world">
          {/* Grille */}
          <div className="map-grid" />

          {/* Chemins vers les territoires */}
          <svg className="path-container" style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: worldWidth,
            height: worldHeight,
          }}>
            {/* Chemin vers PYRAMID */}
            <path
              className="map-path"
              d={`M ${centerX} ${centerY} Q ${(centerX + CONFIG.territories.pyramid.position.x) / 2} ${centerY + 100} ${CONFIG.territories.pyramid.position.x} ${CONFIG.territories.pyramid.position.y}`}
              stroke="#3b82f6"
              strokeDasharray="8 4"
              style={{ animationDelay: '0.5s' }}
            />
            {/* Chemin vers DELIBERATA */}
            <path
              className="map-path"
              d={`M ${centerX} ${centerY} Q ${centerX + 100} ${(centerY + CONFIG.territories.deliberata.position.y) / 2} ${CONFIG.territories.deliberata.position.x} ${CONFIG.territories.deliberata.position.y}`}
              stroke="#8b5cf6"
              strokeDasharray="8 4"
              style={{ animationDelay: '1s' }}
            />
            {/* Chemin vers CAPSULE */}
            <path
              className="map-path"
              d={`M ${centerX} ${centerY} Q ${(centerX + CONFIG.territories.capsule.position.x) / 2 + 100} ${(centerY + CONFIG.territories.capsule.position.y) / 2} ${CONFIG.territories.capsule.position.x} ${CONFIG.territories.capsule.position.y}`}
              stroke="#10b981"
              strokeDasharray="8 4"
              style={{ animationDelay: '1.5s' }}
            />
          </svg>

          {/* Centre de la carte */}
          <div className="map-center">
            <div className="center-pin" onClick={goToCenter}>
              <div className="center-icon">
                🏫
              </div>
            </div>
            <div style={{
              textAlign: 'center',
              marginTop: '1rem',
              fontFamily: "'Space Grotesk', sans-serif",
            }}>
              <div style={{
                fontSize: '0.9rem',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.8)',
                letterSpacing: '0.1em',
              }}>
                ORGANISME DE FORMATION
              </div>
              <div style={{
                fontSize: '0.65rem',
                opacity: 0.4,
                marginTop: '0.25rem',
              }}>
                POINT CENTRAL
              </div>
            </div>
          </div>

          {/* Territoires */}
          <TerritoryPyramid onInfoClick={handleInfoClick} />
          <TerritoryDeliberata
            onInfoClick={handleInfoClick}
            focusedStep={focusedStep}
            onStepFocus={handleStepFocus}
          />
          <TerritoryCapsule onInfoClick={handleInfoClick} />

          {/* Overlay gradient */}
          <div className="map-gradient-overlay" />
        </div>
      </div>

      {/* Navigation */}
      <div className="nav-bar">
        <button className="nav-btn" onClick={goToCenter}>
          🏫 Centre
        </button>
        <button className="nav-btn" onClick={() => navigateTo('pyramid')}>
          🔷 Pyramid
        </button>
        <button className="nav-btn" onClick={() => navigateTo('deliberata')}>
          🟣 Deliberata
        </button>
        <button className="nav-btn" onClick={() => navigateTo('capsule')}>
          🟢 Capsule Nomade
        </button>
      </div>

      {/* Zoom controls */}
      <div className="zoom-controls">
        <button className="zoom-btn" onClick={zoomIn}>+</button>
        <button className="zoom-btn" onClick={zoomOut}>−</button>
      </div>

      {/* Mini-map */}
      {showMiniMap && (
        <div className="mini-map" onClick={goToCenter}>
          {/* Centre */}
          <div className="mini-map-dot" style={{
            left: `${(centerX / worldWidth) * 100}%`,
            top: `${(centerY / worldHeight) * 100}%`,
            background: '#3b82f6',
            width: 8,
            height: 8,
          }} />
          {/* Pyramid */}
          <div className="mini-map-dot" style={{
            left: `${(CONFIG.territories.pyramid.position.x / worldWidth) * 100}%`,
            top: `${(CONFIG.territories.pyramid.position.y / worldHeight) * 100}%`,
            background: '#3b82f6',
          }} />
          {/* Deliberata */}
          <div className="mini-map-dot" style={{
            left: `${(CONFIG.territories.deliberata.position.x / worldWidth) * 100}%`,
            top: `${(CONFIG.territories.deliberata.position.y / worldHeight) * 100}%`,
            background: '#8b5cf6',
          }} />
          {/* Capsule */}
          <div className="mini-map-dot" style={{
            left: `${(CONFIG.territories.capsule.position.x / worldWidth) * 100}%`,
            top: `${(CONFIG.territories.capsule.position.y / worldHeight) * 100}%`,
            background: '#10b981',
          }} />
          {/* Viewport indicator */}
          <div className="mini-map-viewport" style={{
            left: `${(-viewState.x / worldWidth) * 100}%`,
            top: `${(-viewState.y / worldHeight) * 100}%`,
            width: `${(window.innerWidth / worldWidth / viewState.scale) * 100}%`,
            height: `${(window.innerHeight / worldHeight / viewState.scale) * 100}%`,
          }} />
        </div>
      )}
    </div>
  );
}