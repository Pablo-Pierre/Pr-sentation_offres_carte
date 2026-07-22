// Configuration de la carte interactive
const CONFIG = {
  // Dimensions du monde
  world: {
    width: 4000,
    height: 3000,
  },

  // Point central (Organisme de Formation)
  center: {
    x: 2000,
    y: 1500,
  },

  // Territoires
  territories: {
    pyramid: {
      id: 'pyramid',
      name: 'PYRAMID',
      subtitle: "L'ERP au service de vos enjeux",
      color: '#3b82f6',
      colorSecondary: '#06b6d4',
      position: { x: 700, y: 900 },
      buildings: [
        { id: 'achats', label: 'Gestion des achats', icon: '🏢', x: 0, y: -80,
          info: 'Optimisez vos achats avec une gestion centralisée des fournisseurs, des commandes et des budgets.' },
        { id: 'ventes', label: 'Gestion des ventes', icon: '🏢', x: 80, y: -40,
          info: 'Suivez vos opportunités, devis et factures en temps réel pour maximiser votre chiffre d\'affaires.' },
        { id: 'financiere', label: 'Gestion financière', icon: '💳', x: 80, y: 40,
          info: 'Pilotez votre trésorerie, budgets et comptabilité avec une vision consolidée.' },
        { id: 'stocks', label: 'Stocks', icon: '📦', x: 0, y: 80,
          info: 'Gérez vos inventaires avec précision et anticipez vos besoins d\'approvisionnement.' },
        { id: 'qualite', label: 'Qualité', icon: '✅', x: -80, y: 40,
          info: 'Assurez la conformité et l\'amélioration continue de vos processus qualité.' },
        { id: 'traçabilite', label: 'Traçabilité', icon: '🔍', x: -80, y: -40,
          info: 'Garantissez une traçabilité complète de vos produits et processus.' },
      ],
      features: [
        'Gestion centralisée',
        'Base de données unique',
        'Vision en temps réel',
        'Automatisation',
        'Optimisation des processus',
      ]
    },

    deliberata: {
      id: 'deliberata',
      name: 'DELIBERATA',
      subtitle: 'Conseil & Stratégie Numérique',
      color: '#8b5cf6',
      colorSecondary: '#1e1b4b',
      position: { x: 2000, y: 400 },
      steps: [
        { id: 'analyse', label: 'Analyse', icon: '🔎',
          info: 'Diagnostic approfondi de votre organisation et de vos besoins numériques.' },
        { id: 'strategie', label: 'Stratégie', icon: '🎯',
          info: 'Définition d\'une feuille de route stratégique alignée sur vos objectifs.' },
        { id: 'transformation', label: 'Transformation', icon: '🔄',
          info: 'Accompagnement dans la transformation digitale de vos processus.' },
        { id: 'deploiement', label: 'Déploiement', icon: '🚀',
          info: 'Mise en œuvre opérationnelle des solutions choisies.' },
        { id: 'accompagnement', label: 'Accompagnement', icon: '🤝',
          info: 'Suivi continu et accompagnement au changement pour une adoption réussie.' },
      ],
      features: [
        'Stratégie numérique',
        'Conduite du changement',
        'Accompagnement',
        'Assistance',
        'Expertise',
        'Pilotage des projets',
      ]
    },

    capsule: {
      id: 'capsule',
      name: 'CAPSULE NOMADE',
      subtitle: 'Séminaires & Événements',
      color: '#10b981',
      colorSecondary: '#047857',
      position: { x: 3200, y: 1200 },
      areas: [
        { id: 'seminaires', label: 'Séminaires', icon: '🌿',
          info: 'Des séminaires immersifs en pleine nature pour stimuler la créativité et la réflexion.' },
        { id: 'evenements', label: 'Événements', icon: '🎉',
          info: 'Organisez vos événements dans un cadre exceptionnel, loin du tumulte quotidien.' },
        { id: 'cohesion', label: 'Cohésion d\'équipe', icon: '🤗',
          info: 'Renforcez les liens de votre équipe avec des activités uniques et fédératrices.' },
        { id: 'experiences', label: 'Expériences', icon: '✨',
          info: 'Vivez des expériences personnalisées créées sur mesure pour vos collaborateurs.' },
      ],
      features: [
        'Séminaires en pleine nature',
        'Événements sur mesure',
        'Cohésion d\'équipe',
        'Expériences personnalisées',
        'Bien-être au travail',
      ]
    }
  }
};