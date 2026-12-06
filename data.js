// Source unique des données du portfolio — bilingue (fr/en).
// Les champs traduisibles sont des objets {fr, en}.
window.portfolio = {
  name: 'Portfolio',
  github: 'https://github.com/Shok75',
  // Endpoint HTTPS du formulaire de contact (ex: service de formulaire).
  // Laisser vide = le formulaire s'affiche mais l'envoi est désactivé.
  contactEndpoint: 'https://formspree.io/f/mvkgzpyk',
  availability: {
    fr: 'Recherche de stage · 4 mois ou plus à partir de mars',
    en: 'Seeking an internship · 4+ months from March'
  },
  // Clés de catégorie = tokens ; les libellés sont traduits dans i18n.js
  skills: {
    languages: ['Java', 'PHP', 'Python', 'JavaScript', 'HTML', 'CSS', 'C', 'Bash / Unix'],
    technologies: ['JavaFX', 'MySQL', 'PostgreSQL', 'MongoDB', 'Git', 'Maven'],
    tools: ['IntelliJ', 'PyCharm', 'PHPStorm', 'Linux']
  },
  education: {
    period: '2024 — 2027',
    title: { fr: 'BUT Informatique', en: 'BSc in Computer Science (BUT)' },
    description: {
      fr: 'Parcours Réalisation d’applications : conception, développement et validation. Développement web et logiciel, bases de données et travail en équipe (SAÉ).',
      en: 'Application Development track: design, development and validation. Web & software development, databases and project-based teamwork (SAÉ).'
    },
    tags: {
      fr: ['Conception & développement', 'Tests & validation', 'Gestion de projet'],
      en: ['Design & development', 'Testing & validation', 'Project management']
    }
  },
  projects: [
    {
      id: 'demon-realm',
      name: 'Demon Realm',
      context: 'academique',
      state: 'in-progress',
      year: '2025',
      github: 'https://github.com/Shok75/DemonRealm',
      tech: ['Java', 'JavaFX', 'Git', 'Maven'],
      description: {
        fr: 'Jeu d’aventure 2D développé en Java avec JavaFX. Système de combat, inventaire, craft et monde explorable.',
        en: '2D adventure game built in Java with JavaFX. Combat system, inventory, crafting and an explorable world.'
      },
      features: [
        [{ fr: 'Monde explorable', en: 'Explorable world' }, { fr: 'Un monde 2D généré avec différents biomes et environnements à découvrir.', en: 'A 2D world with varied biomes and environments to discover.' }],
        [{ fr: 'Système de combat', en: 'Combat system' }, { fr: 'Combats dynamiques avec différentes armes et attaques spéciales.', en: 'Dynamic combat with different weapons and special attacks.' }],
        [{ fr: 'Inventaire & craft', en: 'Inventory & crafting' }, { fr: 'Gestion d’inventaire et système de crafting pour créer des objets.', en: 'Inventory management and a crafting system to create items.' }]
      ],
      challenges: [
        [{ fr: 'Gestion des collisions', en: 'Collision handling' }, { fr: 'Détection des collisions pour les interactions joueur-environnement et joueur-ennemis.', en: 'Collision detection for player-environment and player-enemy interactions.' }],
        [{ fr: 'Architecture MVC', en: 'MVC architecture' }, { fr: 'Séparation de la logique métier, de l’affichage et des contrôles.', en: 'Separation of business logic, rendering and controls.' }],
        [{ fr: 'Optimisation des performances', en: 'Performance optimization' }, { fr: 'Gestion du rendu graphique et de la boucle de jeu.', en: 'Graphics rendering and game-loop management.' }]
      ],
      images: [
        ['menuDemonRealm', { fr: 'Menu principal', en: 'Main menu' }],
        ['gameplay', { fr: 'Exploration du monde', en: 'World exploration' }],
        ['combat', { fr: 'Système de combat', en: 'Combat system' }],
        ['craft', { fr: 'Inventaire et crafting', en: 'Inventory and crafting' }]
      ]
    },
    {
      id: 'assomanager',
      name: 'AssoManager',
      context: 'academique',
      state: 'done',
      year: '2026',
      github: 'https://github.com/Shok75/AssoManager',
      tech: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'MVC'],
      description: {
        fr: 'Plateforme web de gestion multi-associations développée en PHP avec architecture MVC. Une solution de gestion de buvettes associatives.',
        en: 'Web platform for multi-association management, built in PHP with an MVC architecture. A solution to run association bars/canteens.'
      },
      features: [
        [{ fr: 'Multi-associations', en: 'Multi-association' }, { fr: 'Gestion de plusieurs associations avec isolation complète des données.', en: 'Manage several associations with full data isolation.' }],
        [{ fr: 'Gestion en temps réel', en: 'Real-time management' }, { fr: 'Suivi des commandes et du stock en temps réel avec notifications.', en: 'Real-time order and stock tracking with notifications.' }],
        [{ fr: 'Système de paiement', en: 'Payment system' }, { fr: 'Gestion des soldes, transactions et historique complet.', en: 'Balance management, transactions and full history.' }],
        [{ fr: 'Statistiques', en: 'Statistics' }, { fr: 'Tableaux de bord et graphiques pour le suivi des ventes.', en: 'Dashboards and charts to track sales.' }]
      ],
      challenges: [
        [{ fr: 'Isolation multi-associations', en: 'Multi-tenant isolation' }, { fr: 'Séparation stricte des données des associations sur une infrastructure commune.', en: 'Strict data separation between associations on shared infrastructure.' }],
        [{ fr: 'Architecture MVC', en: 'MVC architecture' }, { fr: 'Architecture modulaire permettant l’ajout de nouvelles fonctionnalités.', en: 'Modular architecture allowing new features to be added easily.' }],
        [{ fr: 'Sécurité des transactions', en: 'Transaction security' }, { fr: 'Contrôles rigoureux pour la gestion des soldes et des paiements.', en: 'Rigorous controls for balance and payment handling.' }]
      ],
      roles: [
        [{ fr: 'Administrateur', en: 'Administrator' }, { fr: 'Gestion des associations, configuration globale, validation des demandes et statistiques globales.', en: 'Association management, global configuration, request approval and global statistics.' }],
        [{ fr: 'Gestionnaire', en: 'Manager' }, { fr: 'Gestion du stock, création de produits, fournisseurs et statistiques de l’association.', en: 'Stock management, product creation, suppliers and association statistics.' }],
        [{ fr: 'Barman', en: 'Bartender' }, { fr: 'Prise de commandes, transactions, consultation du stock et historique des ventes.', en: 'Taking orders, transactions, stock lookup and sales history.' }],
        [{ fr: 'Client', en: 'Customer' }, { fr: 'Rechargement du solde, consultation du compte, historique des achats et profil personnel.', en: 'Top up balance, view account, purchase history and personal profile.' }]
      ],
      images: [
        ['accueil', { fr: 'Accueil clients', en: 'Customer home' }],
        ['historique', { fr: 'Historique', en: 'History' }],
        ['vente', { fr: 'Interface de commandes', en: 'Ordering interface' }],
        ['stats', { fr: 'Graphiques et statistiques', en: 'Charts and statistics' }]
      ]
    },
    {
      id: 'jpo-visiteurs',
      name: { fr: 'Gestion Visiteurs JPO', en: 'Open Day Visitor Manager' },
      context: 'academique',
      state: 'done',
      year: '2026',
      github: '',
      tech: ['React', 'TypeScript', 'Python', 'Flask', 'MongoDB'],
      description: {
        fr: 'Application de gestion des visiteurs des journées portes ouvertes de l’IUT, réalisée en équipe : inscription des lycéens et tableau de bord des gestionnaires.',
        en: 'Visitor management app for the university open days, built as a team: student sign-up and a dashboard for staff.'
      },
      features: [
        [{ fr: 'Inscription en étapes', en: 'Step-by-step sign-up' }, { fr: 'Formulaire guidé selon le bac et les spécialités, avec consentement RGPD obligatoire.', en: 'Guided form based on the student background, with mandatory GDPR consent.' }],
        [{ fr: 'Statistiques', en: 'Statistics' }, { fr: 'Répartition par département, type de bac et jour, note moyenne des avis.', en: 'Breakdown by department, background and day, average feedback rating.' }],
        [{ fr: 'Gestion des visiteurs', en: 'Visitor management' }, { fr: 'Recherche, filtres, modification et export CSV des inscrits.', en: 'Search, filters, editing and CSV export of registrants.' }],
        [{ fr: 'Avis des visiteurs', en: 'Visitor feedback' }, { fr: 'Note et commentaire recueillis juste après l’inscription.', en: 'Rating and comment collected right after sign-up.' }]
      ],
      challenges: [
        [{ fr: 'API REST sécurisée', en: 'Secured REST API' }, { fr: 'Backend Flask découpé par fonctionnalité, authentification par jeton JWT et documentation Swagger.', en: 'Feature-based Flask backend, JWT authentication and Swagger documentation.' }],
        [{ fr: 'Données personnelles', en: 'Personal data' }, { fr: 'Consentement explicite et données limitées au besoin de la JPO.', en: 'Explicit consent and data limited to what the open day needs.' }]
      ],
      images: [
        ['jpo-formulaire', { fr: 'Formulaire d’inscription', en: 'Sign-up form' }],
        ['jpo-stats', { fr: 'Statistiques', en: 'Statistics' }],
        ['jpo-visiteurs', { fr: 'Liste des visiteurs', en: 'Visitor list' }],
        ['jpo-avis', { fr: 'Avis', en: 'Feedback' }]
      ]
    },
    {
      id: 'heist',
      name: 'HEIST',
      context: 'academique',
      state: 'in-progress',
      year: '2026',
      github: '',
      tech: ['TypeScript', 'React', 'NestJS', 'PostgreSQL', 'Prisma', 'Socket.IO', 'Git'],
      description: {
        fr: 'Plateforme de tournois esport en équipes pour une association étudiante, réalisée en binôme. API REST NestJS temps réel et interface React mobile first.',
        en: 'Team-based esports tournament platform for a student association, built as a pair. Real-time NestJS REST API and a mobile-first React interface.'
      },
      features: [
        [{ fr: 'Brackets automatiques', en: 'Automatic brackets' }, { fr: 'Génération du tableau à élimination directe et saisie des résultats match par match.', en: 'Single-elimination bracket generation and match-by-match result entry.' }],
        [{ fr: 'Temps réel', en: 'Real time' }, { fr: 'Scores, brackets et chat d’équipe mis à jour sans recharger la page (Socket.IO).', en: 'Scores, brackets and team chat update without reloading the page (Socket.IO).' }],
        [{ fr: 'Équipes & capitaines', en: 'Teams & captains' }, { fr: 'Création d’équipe, demandes d’adhésion, gestion des membres et chat privé.', en: 'Team creation, join requests, member management and private chat.' }],
        [{ fr: 'Panel d’administration', en: 'Admin panel' }, { fr: 'Cycle de vie des tournois, catalogue de jeux (IGDB) et modération.', en: 'Tournament lifecycle, game catalogue (IGDB) and moderation.' }]
      ],
      challenges: [
        [{ fr: 'Droits d’accès', en: 'Access control' }, { fr: 'Rôles visiteur / joueur / capitaine / admin, chaque règle couverte par un test de refus (e2e).', en: 'Visitor / player / captain / admin roles, each rule covered by a refusal test (e2e).' }],
        [{ fr: 'Front indépendant du back', en: 'Backend-independent frontend' }, { fr: 'Couche d’accès unique avec une implémentation simulée (mocks) et une implémentation HTTP.', en: 'Single data-access layer with a mocked implementation and an HTTP one.' }],
        [{ fr: 'Qualité & CI', en: 'Quality & CI' }, { fr: 'Tests Jest et Vitest, intégration continue GitHub Actions, fiches de décision et audit de sécurité.', en: 'Jest and Vitest tests, GitHub Actions CI, decision records and a security audit.' }]
      ],
      roles: [
        [{ fr: 'Administrateur', en: 'Administrator' }, { fr: 'Crée et pilote les tournois, saisit les résultats, gère le catalogue de jeux.', en: 'Creates and runs tournaments, enters results, manages the game catalogue.' }],
        [{ fr: 'Capitaine', en: 'Captain' }, { fr: 'Constitue son équipe, accepte les demandes et l’inscrit aux tournois.', en: 'Builds the team, accepts requests and registers it for tournaments.' }],
        [{ fr: 'Joueur', en: 'Player' }, { fr: 'Rejoint une équipe, échange dans le chat et suit ses matchs.', en: 'Joins a team, chats with teammates and follows their matches.' }],
        [{ fr: 'Visiteur', en: 'Visitor' }, { fr: 'Consulte les tournois, les brackets et le classement en direct.', en: 'Browses tournaments, brackets and live rankings.' }]
      ],
      images: [
        ['heist-accueil', { fr: 'Accueil', en: 'Home' }],
        ['heist-bracket', { fr: 'Bracket en direct', en: 'Live bracket' }],
        ['heist-admin', { fr: 'Panel d’administration', en: 'Admin panel' }],
        ['heist-espace', { fr: 'Espace joueur', en: 'Player dashboard' }]
      ]
    },
    {
      id: 'quizzard',
      name: 'Quizzard',
      context: 'academique',
      state: 'in-progress',
      year: '2026',
      github: 'https://github.com/DUT-Info-Montreuil/SAE_S5_2026_Quizzard_Back',
      tech: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'WebSocket'],
      description: {
        fr: 'Outil de quiz en direct pour les enseignants de l’IUT, réalisé en équipe : le cours PDF devient un support interactif, les étudiants répondent depuis leur téléphone.',
        en: 'Live quiz tool for university teachers, built as a team: the PDF course becomes interactive and students answer from their phone.'
      },
      features: [
        [{ fr: 'Cours interactif', en: 'Interactive course' }, { fr: 'Import du cours en PDF et insertion de pages de quiz entre les diapositives.', en: 'PDF course import and quiz pages inserted between slides.' }],
        [{ fr: 'Séance en direct', en: 'Live session' }, { fr: 'Lancement par QR code, minuteur et réponses affichées en temps réel.', en: 'QR code launch, timer and answers shown in real time.' }],
        [{ fr: 'Côté étudiant', en: 'Student side' }, { fr: 'Rejoindre sans compte depuis le téléphone, compte de l’IUT pour un quiz noté.', en: 'Join from a phone without an account, university account for graded quizzes.' }],
        [{ fr: 'Classements', en: 'Rankings' }, { fr: 'Classement mis à jour à la clôture de chaque question.', en: 'Leaderboard updated when each question closes.' }]
      ],
      challenges: [
        [{ fr: 'Temps réel', en: 'Real time' }, { fr: 'Canal WebSocket (STOMP) entre l’enseignant et les étudiants, réponses visibles en moins d’une seconde.', en: 'WebSocket (STOMP) channel between teacher and students, answers visible in under a second.' }],
        [{ fr: 'Architecture & qualité', en: 'Architecture & quality' }, { fr: 'API Spring Boot par fonctionnalité, migrations Flyway, tests d’intégration avec Testcontainers.', en: 'Feature-based Spring Boot API, Flyway migrations, integration tests with Testcontainers.' }],
        [{ fr: 'Authentification LDAP', en: 'LDAP authentication' }, { fr: 'Connexion par l’annuaire de l’IUT pour les quiz notés.', en: 'University directory sign-in for graded quizzes.' }]
      ],
      images: [
        ['quizzard-editeur', { fr: 'Éditeur de cours', en: 'Course editor' }],
        ['quizzard-seance', { fr: 'Lancement par QR code', en: 'QR code launch' }],
        ['quizzard-direct', { fr: 'Question en direct', en: 'Live question' }],
        ['quizzard-mobile', { fr: 'Vue étudiant', en: 'Student view' }]
      ]
    },
    {
      id: 'climat-fitness',
      name: 'Climat Fitness',
      context: 'academique',
      state: 'in-progress',
      year: '2026',
      github: '',
      tech: ['TypeScript', 'React Native', 'Expo', 'Node.js', 'SQL'],
      description: {
        fr: 'Application mobile d’une salle de sport éco-responsable où les machines produisent de l’énergie, réalisée en équipe : vitrine, préinscription, espace adhérent et administration.',
        en: 'Mobile app for an eco-friendly gym whose machines produce energy, built as a team: showcase, pre-registration, member area and administration.'
      },
      features: [
        [{ fr: 'Découverte du club', en: 'Club discovery' }, { fr: 'Onglets accessibles sans compte : activités, coachs, horaires et valeurs du club.', en: 'Tabs available without an account: activities, coaches, schedule and club values.' }],
        [{ fr: 'Préinscription & inscription', en: 'Pre-registration & sign-up' }, { fr: 'Parcours guidés avec validation des formulaires et choix de formule.', en: 'Guided flows with form validation and plan selection.' }],
        [{ fr: 'Espace administration', en: 'Admin area' }, { fr: 'Abonnements à valider, gel d’abonnement, planning des séances.', en: 'Subscriptions to approve, membership freeze, session planning.' }],
        [{ fr: 'Contrôle d’accès', en: 'Access control' }, { fr: 'Scan du QR code de l’adhérent à l’entrée de la salle.', en: 'Member QR code scan at the gym entrance.' }]
      ],
      challenges: [
        [{ fr: 'Une base, deux cibles', en: 'One codebase, two targets' }, { fr: 'React Native avec Expo : la même application tourne sur téléphone et dans le navigateur.', en: 'React Native with Expo: the same app runs on phones and in the browser.' }],
        [{ fr: 'Front découplé du serveur', en: 'Frontend decoupled from server' }, { fr: 'Données simulées en mémoire tant que l’API Node.js n’est pas branchée.', en: 'In-memory mocked data until the Node.js API is plugged in.' }]
      ],
      images: [
        ['climat-accueil', { fr: 'Accueil, activités, horaires', en: 'Home, activities, schedule' }],
        ['climat-club', { fr: 'Le club et connexion', en: 'Club and sign-in' }],
        ['climat-admin', { fr: 'Administration', en: 'Administration' }]
      ]
    },
    {
      id: 'app-bourse',
      name: { fr: 'Suivi Bourse', en: 'Stock Tracker' },
      context: 'personnel',
      state: 'in-progress',
      year: '2026',
      github: '',
      tech: ['TypeScript', 'Next.js', 'React', 'SQLite', 'Tailwind CSS', 'Java'],
      description: {
        fr: 'Application de suivi de portefeuille boursier personnel (sans achat/vente ni conseil) : comptes multiples, mouvements, cours de marché et graphiques. Fonctionne hors ligne.',
        en: 'Personal stock portfolio tracker (no trading, no advice): multiple accounts, transactions, market quotes and charts. Works offline.'
      },
      features: [
        [{ fr: 'Tableau de bord', en: 'Dashboard' }, { fr: 'Patrimoine, apports, plus-values et répartition par secteur, pays ou compte, filtrables par période.', en: 'Net worth, contributions, gains and allocation by sector, country or account, filterable by period.' }],
        [{ fr: 'Cours de marché', en: 'Market quotes' }, { fr: 'Synchronisation Yahoo Finance avec repli automatique et derniers cours mémorisés hors ligne.', en: 'Yahoo Finance sync with automatic fallback and last quotes kept offline.' }],
        [{ fr: 'Mouvements journalisés', en: 'Logged transactions' }, { fr: 'Achats, ventes, versements, dividendes ; modification et suppression douce tracées.', en: 'Buys, sells, deposits, dividends; edits and soft deletes are audited.' }],
        [{ fr: 'Statistiques & graphiques', en: 'Statistics & charts' }, { fr: 'Évolution des titres, dividendes mensuels et analyse pédagogique des données.', en: 'Holdings history, monthly dividends and an educational data analysis.' }]
      ],
      challenges: [
        [{ fr: 'Persistance locale fiable', en: 'Reliable local storage' }, { fr: 'Base SQLite intégrée, journal d’audit et sauvegarde quotidienne automatique.', en: 'Embedded SQLite database, audit log and automatic daily backup.' }],
        [{ fr: 'Mode hors ligne', en: 'Offline mode' }, { fr: 'Cours mémorisés et indication de la dernière synchronisation quand le marché est injoignable.', en: 'Stored quotes and last-sync notice when the market is unreachable.' }],
        [{ fr: 'Lancement en un clic', en: 'One-click launch' }, { fr: 'Lanceur Windows/macOS/Linux qui compile et démarre l’application, plus un compagnon Android.', en: 'Windows/macOS/Linux launcher that builds and starts the app, plus an Android companion.' }]
      ],
      images: [
        ['bourse-dashboard', { fr: 'Tableau de bord', en: 'Dashboard' }],
        ['bourse-actifs', { fr: 'Actifs suivis', en: 'Tracked assets' }],
        ['bourse-actif', { fr: 'Fiche d’un actif', en: 'Asset detail' }],
        ['bourse-mouvements', { fr: 'Mouvements', en: 'Transactions' }]
      ]
    },
    {
      id: 'recherche-alternance',
      name: { fr: 'Recherche Alternance & Stages', en: 'Internship & Work-Study Finder' },
      context: 'personnel',
      state: 'in-progress',
      year: '2026',
      github: '',
      tech: ['Python', 'Flask', 'JavaScript', 'SQLite', 'pytest'],
      description: {
        fr: 'Application Windows qui cherche des offres d’alternance et de stage sur plusieurs sites, les classe selon le CV et prépare les candidatures.',
        en: 'Windows app that searches internship and work-study offers across several sites, ranks them against the CV and prepares applications.'
      },
      features: [
        [{ fr: 'Recherche multi-sites', en: 'Multi-site search' }, { fr: 'Interrogation de plusieurs sources en une fois, doublons supprimés, offres notées selon le CV.', en: 'Several sources queried at once, duplicates removed, offers scored against the CV.' }],
        [{ fr: 'Candidatures en lot', en: 'Batch applications' }, { fr: 'CV adapté et lettre de motivation en PDF et Word lisibles par les logiciels de tri (ATS).', en: 'Tailored CV and cover letter in PDF and Word, readable by applicant tracking systems.' }],
        [{ fr: 'Suivi des candidatures', en: 'Application tracking' }, { fr: 'Statuts, relances, entretiens et bilan chiffré.', en: 'Statuses, follow-ups, interviews and a numeric summary.' }],
        [{ fr: 'Export Excel', en: 'Excel export' }, { fr: 'Tableau de toutes les offres avec liens, score et dossier de candidature.', en: 'Spreadsheet of all offers with links, score and application folder.' }]
      ],
      challenges: [
        [{ fr: 'Qualité & CI', en: 'Quality & CI' }, { fr: 'Plus de 50 fichiers de tests pytest, intégration continue GitHub Actions et build de l’exécutable.', en: '50+ pytest test files, GitHub Actions CI and executable build.' }],
        [{ fr: 'Application de bureau', en: 'Desktop app' }, { fr: 'Serveur Flask local affiché dans une fenêtre native, sans rien installer.', en: 'Local Flask server shown in a native window, nothing to install.' }]
      ],
      images: [
        ['alternance-recherche', { fr: 'Recherche', en: 'Search' }],
        ['alternance-offres', { fr: 'Mes offres', en: 'My offers' }],
        ['alternance-bilan', { fr: 'Bilan', en: 'Summary' }],
        ['alternance-cv', { fr: 'Mes CV', en: 'My CVs' }]
      ]
    },
    {
      id: 'tri-photos',
      name: 'Tri Photos',
      context: 'personnel',
      state: 'done',
      year: '2026',
      github: '',
      tech: ['Python', 'Pillow', 'HTML', 'JavaScript'],
      description: {
        fr: 'Outil hors ligne qui range automatiquement photos et vidéos par année et par sujet, à partir des dates de prise de vue.',
        en: 'Offline tool that automatically sorts photos and videos by year and subject, based on when they were taken.'
      },
      features: [
        [{ fr: 'Analyse des dates', en: 'Date analysis' }, { fr: 'Lecture des données EXIF, regroupement en séances de prise de vue.', en: 'Reads EXIF data and groups pictures into shooting sessions.' }],
        [{ fr: 'Nommage des sujets', en: 'Subject naming' }, { fr: 'Miniatures par séance, le même nom réunit plusieurs séances d’une année.', en: 'Thumbnails per session, the same name merges sessions of a year.' }],
        [{ fr: 'Rangement réversible', en: 'Reversible sorting' }, { fr: 'Aperçu avant copie et annulation complète du rangement.', en: 'Preview before copying and full undo.' }],
        [{ fr: '100 % hors ligne', en: 'Fully offline' }, { fr: 'Aucune photo ne quitte l’ordinateur ; exécutable Windows sans installation.', en: 'No photo leaves the computer; Windows executable, no install.' }]
      ],
      challenges: [
        [{ fr: 'Interface locale sécurisée', en: 'Secure local UI' }, { fr: 'Serveur HTTP local protégé par un jeton secret, le navigateur ne sert que d’écran.', en: 'Local HTTP server protected by a secret token; the browser is only a screen.' }],
        [{ fr: 'Build automatisé', en: 'Automated build' }, { fr: 'Exécutable Windows généré par GitHub Actions.', en: 'Windows executable built by GitHub Actions.' }]
      ],
      images: [
        ['triphotos-analyse', { fr: 'Analyse', en: 'Analysis' }],
        ['triphotos-sujets', { fr: 'Nommage des sujets', en: 'Subject naming' }],
        ['triphotos-range', { fr: 'Rangement terminé', en: 'Sorting done' }]
      ]
    }
  ]
};
