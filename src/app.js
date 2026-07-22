// ============================================
// APP PRINCIPALE - Écosystème Numérique
// ============================================

function App() {
  const [showMap, setShowMap] = React.useState(false);
  const [modalData, setModalData] = React.useState(null);
  const [fadeIn, setFadeIn] = React.useState(false);

  // Écouter les événements d'affichage d'info
  React.useEffect(() => {
    const handleShowInfo = (e) => {
      setModalData(e.detail);
    };
    window.addEventListener('showInfo', handleShowInfo);
    return () => window.removeEventListener('showInfo', handleShowInfo);
  }, []);

  // Gérer l'entrée sur la carte
  const handleEnter = () => {
    setShowMap(true);
    // Déclencher l'animation d'apparition
    setTimeout(() => setFadeIn(true), 100);
  };

  // Gérer le clic sur un territoire depuis la carte
  const handleTerritoryClick = (territoryId) => {
    const territory = CONFIG.territories[territoryId];
    if (!territory) return;

    // Ouvrir le modal avec les infos du territoire
    setModalData({
      title: territory.name,
      icon: territoryId === 'pyramid' ? '🔷' : territoryId === 'deliberata' ? '🟣' : '🟢',
      subtitle: territory.subtitle,
      description: '',
      color: territory.color,
      features: territory.features || [],
      details: territoryId === 'pyramid' 
        ? ['Gestion des achats', 'Gestion des ventes', 'Gestion financière', 'Stocks', 'Qualité', 'Traçabilité']
        : territoryId === 'deliberata'
        ? ['Analyse', 'Stratégie', 'Transformation', 'Déploiement', 'Accompagnement']
        : ['Séminaires', 'Événements', 'Cohésion d\'équipe', 'Expériences personnalisées'],
    });
  };

  // Fermer le modal
  const handleCloseModal = () => {
    setModalData(null);
  };

  return (
    <>
      {/* Particules d'ambiance */}
      <Particles count={50} />

      {/* Écran d'accueil */}
      {!showMap && <SplashScreen onEnter={handleEnter} />}

      {/* Carte interactive */}
      {showMap && (
        <div style={{
          opacity: fadeIn ? 1 : 0,
          transition: 'opacity 1.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}>
          <InteractiveMap onTerritoryClick={handleTerritoryClick} />
        </div>
      )}

      {/* Modal d'information */}
      <InfoModal data={modalData} onClose={handleCloseModal} />

      {/* Footer / crédits */}
      {showMap && (
        <div style={{
          position: 'fixed',
          bottom: '5.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 40,
          textAlign: 'center',
        }}>
          <div style={{
            fontSize: '0.65rem',
            color: 'rgba(255,255,255,0.15)',
            letterSpacing: '0.1em',
            fontFamily: "'Inter', sans-serif",
          }}>
            Explorez • Découvrez • Innovez
          </div>
        </div>
      )}
    </>
  );
}

// Point d'entrée
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);