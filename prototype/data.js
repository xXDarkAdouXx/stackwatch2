// Catalogue des technos. Sert à la fois au catalogue et au générateur de projet.
// lang : langages compatibles (vide = indépendant du langage).
// tags : easy (débutant), perf, popular, free (open source / gratuit), typed, managed (hébergé, peu d'infra).

const CATEGORIES = {
  lang: 'Langage', frontend: 'Frontend', fullstack: 'Framework fullstack', backend: 'Backend / API',
  db: 'Base de données', orm: 'ORM', realtime: 'Temps réel (instantané)', auth: 'Authentification',
  css: 'CSS / UI', mobile: 'Mobile', desktop: 'Desktop', search: 'Recherche', queue: 'Tâches de fond / files',
  ai: 'IA', payment: 'Paiement', email: 'E-mail', tests: 'Tests', hosting: 'Hébergement / déploiement',
};

const LANGS = { js: 'JavaScript / TypeScript', py: 'Python', java: 'Java', php: 'PHP', go: 'Go', cs: 'C#', rust: 'Rust', dart: 'Dart' };

// Catégories où la techno doit parler le même langage que le backend.
const LANG_BOUND = ['backend', 'orm', 'realtime', 'queue', 'tests', 'fullstack'];

const TECHS = [
  // Langages
  { cat: 'lang', name: 'TypeScript', url: 'https://www.typescriptlang.org', lang: ['js'], tags: ['popular', 'free', 'typed'], desc: 'JavaScript avec typage statique.', pros: ['Même langage front et back', 'Erreurs détectées avant exécution', 'Écosystème npm immense'] },
  { cat: 'lang', name: 'Python', url: 'https://www.python.org', lang: ['py'], tags: ['easy', 'popular', 'free'], desc: 'Langage généraliste, très lisible.', pros: ['Syntaxe simple', 'Roi de la data et de l\'IA', 'Énorme écosystème PyPI'] },
  { cat: 'lang', name: 'Go', url: 'https://go.dev', lang: ['go'], tags: ['perf', 'free', 'typed'], desc: 'Langage compilé de Google, pensé pour les serveurs.', pros: ['Très rapide', 'Concurrence native (goroutines)', 'Binaire unique facile à déployer'] },
  { cat: 'lang', name: 'Java', url: 'https://dev.java', lang: ['java'], tags: ['perf', 'popular', 'free', 'typed'], desc: 'Langage objet historique de l\'entreprise.', pros: ['Très stable', 'Très demandé en entreprise', 'JVM performante'] },
  { cat: 'lang', name: 'PHP', url: 'https://www.php.net', lang: ['php'], tags: ['easy', 'popular', 'free'], desc: 'Langage web côté serveur.', pros: ['Hébergement partout et pas cher', 'Rapide à prendre en main', 'Laravel / Symfony'] },
  { cat: 'lang', name: 'C#', url: 'https://learn.microsoft.com/dotnet/csharp/', lang: ['cs'], tags: ['perf', 'popular', 'free', 'typed'], desc: 'Langage de Microsoft sur .NET.', pros: ['Outillage excellent', 'Très performant', 'Web, desktop, jeux (Unity)'] },
  { cat: 'lang', name: 'Rust', url: 'https://www.rust-lang.org', lang: ['rust'], tags: ['perf', 'free', 'typed'], desc: 'Langage système sûr en mémoire.', pros: ['Performances du C', 'Pas de garbage collector', 'Sécurité mémoire garantie'] },

  // Frontend
  { cat: 'frontend', name: 'React', url: 'https://react.dev', lang: ['js'], tags: ['popular', 'free'], desc: 'Bibliothèque UI par composants de Meta.', pros: ['La plus utilisée', 'Énorme écosystème', 'Compétence très demandée'] },
  { cat: 'frontend', name: 'Vue.js', url: 'https://vuejs.org', lang: ['js'], tags: ['easy', 'popular', 'free'], desc: 'Framework progressif et accessible.', pros: ['Courbe d\'apprentissage douce', 'Documentation excellente', 'Réactivité intégrée'] },
  { cat: 'frontend', name: 'Svelte', url: 'https://svelte.dev', lang: ['js'], tags: ['easy', 'perf', 'free'], desc: 'Framework compilé, sans virtual DOM.', pros: ['Très peu de code', 'Bundles légers', 'Rapide'] },
  { cat: 'frontend', name: 'Angular', url: 'https://angular.dev', lang: ['js'], tags: ['popular', 'free', 'typed'], desc: 'Framework complet de Google.', pros: ['Tout inclus (routing, forms, HTTP)', 'Structure imposée', 'Apprécié en entreprise'] },

  // Fullstack
  { cat: 'fullstack', name: 'Next.js', url: 'https://nextjs.org', lang: ['js'], tags: ['popular', 'free', 'managed'], desc: 'Framework React fullstack (SSR, API routes).', pros: ['Front + API dans un seul projet', 'Déploiement en 1 clic sur Vercel', 'SEO grâce au rendu serveur'] },
  { cat: 'fullstack', name: 'Nuxt', url: 'https://nuxt.com', lang: ['js'], tags: ['easy', 'free', 'managed'], desc: 'Framework Vue fullstack.', pros: ['Conventions simples', 'Rendu serveur', 'Modules prêts à l\'emploi'] },
  { cat: 'fullstack', name: 'SvelteKit', url: 'https://svelte.dev/docs/kit', lang: ['js'], tags: ['easy', 'perf', 'free'], desc: 'Framework Svelte fullstack.', pros: ['Très léger', 'Routing par fichiers', 'Adaptateurs pour tout hébergeur'] },

  // Backend
  { cat: 'backend', name: 'Express', url: 'https://expressjs.com', lang: ['js'], tags: ['easy', 'popular', 'free'], desc: 'Framework HTTP minimaliste pour Node.js.', pros: ['Ultra simple', 'Énormément de tutos', 'Middlewares pour tout'] },
  { cat: 'backend', name: 'NestJS', url: 'https://nestjs.com', lang: ['js'], tags: ['popular', 'free', 'typed'], desc: 'Framework Node structuré inspiré d\'Angular.', pros: ['Architecture modulaire', 'TypeScript natif', 'Injection de dépendances'] },
  { cat: 'backend', name: 'Fastify', url: 'https://fastify.dev', lang: ['js'], tags: ['perf', 'free'], desc: 'Framework Node orienté performance.', pros: ['Plus rapide qu\'Express', 'Validation par schéma JSON', 'Système de plugins'] },
  { cat: 'backend', name: 'FastAPI', url: 'https://fastapi.tiangolo.com', lang: ['py'], tags: ['easy', 'perf', 'popular', 'free', 'typed'], desc: 'Framework API Python moderne et asynchrone.', pros: ['Doc Swagger générée automatiquement', 'Validation via types Python', 'Asynchrone'] },
  { cat: 'backend', name: 'Django', url: 'https://www.djangoproject.com', lang: ['py'], tags: ['popular', 'free'], desc: 'Framework Python « batteries incluses ».', pros: ['Admin auto-générée', 'ORM et auth intégrés', 'Très sécurisé par défaut'] },
  { cat: 'backend', name: 'Flask', url: 'https://flask.palletsprojects.com', lang: ['py'], tags: ['easy', 'free'], desc: 'Micro-framework Python.', pros: ['Minimaliste', 'Idéal pour débuter', 'Libre de son architecture'] },
  { cat: 'backend', name: 'Spring Boot', url: 'https://spring.io/projects/spring-boot', lang: ['java'], tags: ['perf', 'popular', 'free', 'typed'], desc: 'Framework Java standard en entreprise.', pros: ['Très complet', 'Robuste', 'Standard du marché'] },
  { cat: 'backend', name: 'Laravel', url: 'https://laravel.com', lang: ['php'], tags: ['easy', 'popular', 'free'], desc: 'Framework PHP élégant.', pros: ['Tout inclus (ORM, auth, queues)', 'Productivité', 'Grosse communauté'] },
  { cat: 'backend', name: 'Symfony', url: 'https://symfony.com', lang: ['php'], tags: ['popular', 'free'], desc: 'Framework PHP français, modulaire.', pros: ['Très utilisé en France', 'Composants réutilisables', 'Robuste'] },
  { cat: 'backend', name: 'Gin', url: 'https://gin-gonic.com', lang: ['go'], tags: ['perf', 'free'], desc: 'Framework HTTP pour Go.', pros: ['Très rapide', 'API simple', 'Faible consommation mémoire'] },
  { cat: 'backend', name: 'ASP.NET Core', url: 'https://dotnet.microsoft.com/apps/aspnet', lang: ['cs'], tags: ['perf', 'popular', 'free', 'typed'], desc: 'Framework web de .NET.', pros: ['Parmi les plus rapides', 'Outillage Visual Studio', 'Multiplateforme'] },
  { cat: 'backend', name: 'Axum', url: 'https://github.com/tokio-rs/axum', lang: ['rust'], tags: ['perf', 'free', 'typed'], desc: 'Framework web Rust basé sur Tokio.', pros: ['Performances extrêmes', 'Typage fort', 'Asynchrone'] },

  // Bases de données
  { cat: 'db', name: 'PostgreSQL', url: 'https://www.postgresql.org', lang: [], tags: ['perf', 'popular', 'free'], desc: 'Base relationnelle open source avancée.', pros: ['Fiable et complète', 'JSON, recherche plein texte, extensions', 'Standard du marché'] },
  { cat: 'db', name: 'MySQL', url: 'https://www.mysql.com', lang: [], tags: ['easy', 'popular', 'free'], desc: 'Base relationnelle très répandue.', pros: ['Simple', 'Partout chez les hébergeurs', 'Grosse communauté'] },
  { cat: 'db', name: 'SQLite', url: 'https://www.sqlite.org', lang: [], tags: ['easy', 'free'], desc: 'Base SQL dans un simple fichier.', pros: ['Zéro installation', 'Parfait pour prototyper', 'Très rapide en local'] },
  { cat: 'db', name: 'MongoDB', url: 'https://www.mongodb.com', lang: [], tags: ['easy', 'popular', 'free', 'managed'], desc: 'Base NoSQL orientée documents.', pros: ['Schéma flexible', 'Documents JSON', 'Offre cloud gratuite (Atlas)'] },
  { cat: 'db', name: 'Redis', url: 'https://redis.io', lang: [], tags: ['perf', 'popular'], desc: 'Stockage clé-valeur en mémoire.', pros: ['Ultra rapide', 'Cache, sessions, pub/sub', 'Files d\'attente'] },
  { cat: 'db', name: 'Supabase', url: 'https://supabase.com', lang: [], tags: ['easy', 'managed', 'free'], desc: 'PostgreSQL hébergé + auth + temps réel.', pros: ['Backend prêt en minutes', 'Offre gratuite', 'Temps réel intégré'] },
  { cat: 'db', name: 'Firebase Firestore', url: 'https://firebase.google.com/products/firestore', lang: [], tags: ['easy', 'managed'], desc: 'Base NoSQL temps réel de Google.', pros: ['Synchronisation temps réel', 'Pas de serveur à gérer', 'SDK mobile/web'] },

  // ORM
  { cat: 'orm', name: 'Prisma', url: 'https://www.prisma.io', lang: ['js'], tags: ['easy', 'popular', 'free', 'typed'], desc: 'ORM TypeScript avec schéma déclaratif.', pros: ['Autocomplétion totale', 'Migrations simples', 'Prisma Studio pour voir les données'] },
  { cat: 'orm', name: 'Drizzle', url: 'https://orm.drizzle.team', lang: ['js'], tags: ['perf', 'free', 'typed'], desc: 'ORM TypeScript léger, proche du SQL.', pros: ['Très léger', 'Syntaxe proche du SQL', 'Compatible serverless'] },
  { cat: 'orm', name: 'TypeORM', url: 'https://typeorm.io', lang: ['js'], tags: ['popular', 'free', 'typed'], desc: 'ORM TypeScript à base de décorateurs.', pros: ['Bien intégré à NestJS', 'Active Record ou Data Mapper', 'Nombreuses bases supportées'] },
  { cat: 'orm', name: 'Mongoose', url: 'https://mongoosejs.com', lang: ['js'], tags: ['easy', 'popular', 'free'], desc: 'ODM pour MongoDB.', pros: ['Schémas et validation', 'Simple', 'Standard avec MongoDB'] },
  { cat: 'orm', name: 'SQLAlchemy', url: 'https://www.sqlalchemy.org', lang: ['py'], tags: ['perf', 'popular', 'free'], desc: 'ORM Python de référence.', pros: ['Très puissant', 'Fonctionne avec FastAPI/Flask', 'Migrations via Alembic'] },
  { cat: 'orm', name: 'Django ORM', url: 'https://docs.djangoproject.com/en/stable/topics/db/', lang: ['py'], tags: ['easy', 'popular', 'free'], desc: 'ORM intégré à Django.', pros: ['Inclus dans Django', 'Migrations automatiques', 'Simple'] },
  { cat: 'orm', name: 'Hibernate', url: 'https://hibernate.org', lang: ['java'], tags: ['popular', 'free', 'typed'], desc: 'ORM Java (JPA).', pros: ['Standard Java', 'Intégré à Spring', 'Mature'] },
  { cat: 'orm', name: 'Eloquent', url: 'https://laravel.com/docs/eloquent', lang: ['php'], tags: ['easy', 'popular', 'free'], desc: 'ORM de Laravel.', pros: ['Syntaxe très lisible', 'Relations simples', 'Inclus dans Laravel'] },
  { cat: 'orm', name: 'Doctrine', url: 'https://www.doctrine-project.org', lang: ['php'], tags: ['popular', 'free'], desc: 'ORM de Symfony.', pros: ['Data Mapper propre', 'Migrations', 'Inclus dans Symfony'] },
  { cat: 'orm', name: 'GORM', url: 'https://gorm.io', lang: ['go'], tags: ['easy', 'free'], desc: 'ORM pour Go.', pros: ['Simple', 'Migrations auto', 'Hooks'] },
  { cat: 'orm', name: 'Entity Framework Core', url: 'https://learn.microsoft.com/ef/core/', lang: ['cs'], tags: ['popular', 'free', 'typed'], desc: 'ORM de .NET.', pros: ['Requêtes LINQ', 'Migrations', 'Officiel Microsoft'] },
  { cat: 'orm', name: 'SeaORM', url: 'https://www.sea-ql.org/SeaORM/', lang: ['rust'], tags: ['perf', 'free', 'typed'], desc: 'ORM asynchrone pour Rust.', pros: ['Asynchrone', 'Typé', 'Migrations'] },

  // Temps réel
  { cat: 'realtime', name: 'Socket.IO', url: 'https://socket.io', lang: ['js'], tags: ['easy', 'popular', 'free'], desc: 'Communication bidirectionnelle temps réel.', pros: ['Reconnexion automatique', 'Salons (rooms)', 'Client navigateur fourni'] },
  { cat: 'realtime', name: 'ws', url: 'https://github.com/websockets/ws', lang: ['js'], tags: ['perf', 'free'], desc: 'WebSocket brut pour Node.js.', pros: ['Très léger', 'Rapide', 'Standard WebSocket'] },
  { cat: 'realtime', name: 'Django Channels', url: 'https://channels.readthedocs.io', lang: ['py'], tags: ['free'], desc: 'WebSockets pour Django.', pros: ['Intégré à Django', 'Groupes de diffusion', 'Asynchrone'] },
  { cat: 'realtime', name: 'FastAPI WebSockets', url: 'https://fastapi.tiangolo.com/advanced/websockets/', lang: ['py'], tags: ['easy', 'free'], desc: 'WebSockets natifs dans FastAPI.', pros: ['Rien à installer en plus', 'Asynchrone', 'Simple'] },
  { cat: 'realtime', name: 'Laravel Reverb', url: 'https://reverb.laravel.com', lang: ['php'], tags: ['easy', 'free'], desc: 'Serveur WebSocket officiel Laravel.', pros: ['Intégré à Laravel', 'Broadcasting simple', 'Auto-hébergé'] },
  { cat: 'realtime', name: 'Spring WebSocket', url: 'https://docs.spring.io/spring-framework/reference/web/websocket.html', lang: ['java'], tags: ['free'], desc: 'WebSocket/STOMP dans Spring.', pros: ['Intégré à Spring', 'Protocole STOMP', 'Robuste'] },
  { cat: 'realtime', name: 'SignalR', url: 'https://dotnet.microsoft.com/apps/aspnet/signalr', lang: ['cs'], tags: ['easy', 'free'], desc: 'Temps réel pour ASP.NET Core.', pros: ['Fallback automatique', 'Groupes', 'Officiel Microsoft'] },
  { cat: 'realtime', name: 'Supabase Realtime', url: 'https://supabase.com/docs/guides/realtime', lang: [], tags: ['easy', 'managed'], desc: 'Écoute les changements de la base en direct.', pros: ['Aucun serveur à gérer', 'Lié à PostgreSQL', 'Offre gratuite'] },

  // Auth
  { cat: 'auth', name: 'Auth.js', url: 'https://authjs.dev', lang: ['js'], tags: ['free', 'popular'], desc: 'Authentification pour Next.js et autres.', pros: ['OAuth (Google, GitHub…) en quelques lignes', 'Open source', 'Sessions gérées'] },
  { cat: 'auth', name: 'Clerk', url: 'https://clerk.com', lang: ['js'], tags: ['easy', 'managed'], desc: 'Auth hébergée avec composants UI.', pros: ['Pages de login prêtes', 'MFA inclus', 'Gratuit jusqu\'à un certain volume'] },
  { cat: 'auth', name: 'Supabase Auth', url: 'https://supabase.com/auth', lang: [], tags: ['easy', 'managed', 'free'], desc: 'Auth intégrée à Supabase.', pros: ['E-mail, OAuth, magic link', 'Lié aux règles de la base', 'Offre gratuite'] },
  { cat: 'auth', name: 'Keycloak', url: 'https://www.keycloak.org', lang: [], tags: ['free', 'perf'], desc: 'Serveur d\'identité open source.', pros: ['SSO, OAuth2, OpenID', 'Auto-hébergé', 'Utilisé en entreprise'] },

  // CSS / UI
  { cat: 'css', name: 'Tailwind CSS', url: 'https://tailwindcss.com', lang: [], tags: ['popular', 'free', 'perf'], desc: 'CSS utilitaire.', pros: ['Pas de fichier CSS à maintenir', 'Design cohérent', 'CSS final minimal'] },
  { cat: 'css', name: 'Bootstrap', url: 'https://getbootstrap.com', lang: [], tags: ['easy', 'popular', 'free'], desc: 'Kit de composants CSS classique.', pros: ['Composants prêts', 'Très simple', 'Responsive'] },
  { cat: 'css', name: 'shadcn/ui', url: 'https://ui.shadcn.com', lang: ['js'], tags: ['popular', 'free'], desc: 'Composants React copiables, basés sur Tailwind.', pros: ['Beau par défaut', 'Code dans ton projet', 'Accessible'] },

  // Mobile
  { cat: 'mobile', name: 'React Native (Expo)', url: 'https://expo.dev', lang: ['js'], tags: ['easy', 'popular', 'free'], desc: 'Apps iOS/Android en React.', pros: ['Un seul code pour iOS et Android', 'Réutilise tes compétences React', 'Expo simplifie tout'] },
  { cat: 'mobile', name: 'Flutter', url: 'https://flutter.dev', lang: ['dart'], tags: ['perf', 'popular', 'free'], desc: 'Framework mobile de Google en Dart.', pros: ['UI très fluide', 'Multiplateforme', 'Hot reload'] },

  // Desktop
  { cat: 'desktop', name: 'Electron', url: 'https://www.electronjs.org', lang: ['js'], tags: ['easy', 'popular', 'free'], desc: 'Apps desktop en HTML/JS.', pros: ['Technos web', 'Windows, macOS, Linux', 'Utilisé par VS Code'] },
  { cat: 'desktop', name: 'Tauri', url: 'https://tauri.app', lang: ['js', 'rust'], tags: ['perf', 'free'], desc: 'Apps desktop légères (web + Rust).', pros: ['Binaires très légers', 'Sécurisé', 'Faible mémoire'] },

  // Recherche
  { cat: 'search', name: 'Meilisearch', url: 'https://www.meilisearch.com', lang: [], tags: ['easy', 'perf', 'free'], desc: 'Moteur de recherche instantané.', pros: ['Tolérant aux fautes de frappe', 'Simple à installer', 'Très rapide'] },
  { cat: 'search', name: 'Typesense', url: 'https://typesense.org', lang: [], tags: ['perf', 'free'], desc: 'Moteur de recherche open source.', pros: ['Rapide', 'Facettes et filtres', 'Offre cloud'] },
  { cat: 'search', name: 'Elasticsearch', url: 'https://www.elastic.co/elasticsearch', lang: [], tags: ['perf', 'popular'], desc: 'Moteur de recherche et d\'analyse.', pros: ['Très puissant', 'Logs et analytics', 'Standard en entreprise'] },

  // Files / jobs
  { cat: 'queue', name: 'BullMQ', url: 'https://bullmq.io', lang: ['js'], tags: ['easy', 'free'], desc: 'Files de tâches Node.js sur Redis.', pros: ['Retry, délais, priorités', 'Simple', 'Tableau de bord dispo'] },
  { cat: 'queue', name: 'Celery', url: 'https://docs.celeryq.dev', lang: ['py'], tags: ['popular', 'free'], desc: 'Tâches asynchrones en Python.', pros: ['Standard Python', 'Tâches planifiées', 'Robuste'] },
  { cat: 'queue', name: 'RabbitMQ', url: 'https://www.rabbitmq.com', lang: [], tags: ['perf', 'popular', 'free'], desc: 'Broker de messages.', pros: ['Indépendant du langage', 'Fiable', 'Routage avancé'] },

  // IA
  { cat: 'ai', name: 'Claude API', url: 'https://www.anthropic.com/api', lang: [], tags: ['managed', 'popular'], desc: 'API des modèles Claude d\'Anthropic.', pros: ['Résumé, extraction, classement', 'Long contexte', 'SDK JS et Python'] },
  { cat: 'ai', name: 'Ollama', url: 'https://ollama.com', lang: [], tags: ['easy', 'free'], desc: 'Modèles d\'IA en local.', pros: ['Gratuit', 'Données restent en local', 'Simple à installer'] },
  { cat: 'ai', name: 'Hugging Face', url: 'https://huggingface.co', lang: [], tags: ['free', 'popular'], desc: 'Hub de modèles et datasets open source.', pros: ['Milliers de modèles', 'Bibliothèque Transformers', 'Communauté'] },

  // Paiement / e-mail
  { cat: 'payment', name: 'Stripe', url: 'https://stripe.com', lang: [], tags: ['easy', 'popular', 'managed'], desc: 'Paiement en ligne.', pros: ['Documentation de référence', 'Mode test complet', 'Abonnements'] },
  { cat: 'email', name: 'Resend', url: 'https://resend.com', lang: [], tags: ['easy', 'managed'], desc: 'API d\'e-mails transactionnels.', pros: ['API simple', 'Offre gratuite', 'Templates React Email'] },
  { cat: 'email', name: 'Nodemailer', url: 'https://nodemailer.com', lang: ['js'], tags: ['free', 'popular'], desc: 'Envoi d\'e-mails SMTP depuis Node.', pros: ['Gratuit', 'Fonctionne avec tout SMTP', 'Mature'] },

  // Tests
  { cat: 'tests', name: 'Vitest', url: 'https://vitest.dev', lang: ['js'], tags: ['easy', 'perf', 'free'], desc: 'Tests unitaires rapides pour JS/TS.', pros: ['Très rapide', 'Compatible API Jest', 'Config minimale avec Vite'] },
  { cat: 'tests', name: 'Jest', url: 'https://jestjs.io', lang: ['js'], tags: ['popular', 'free'], desc: 'Framework de tests JS.', pros: ['Très répandu', 'Mocks intégrés', 'Snapshots'] },
  { cat: 'tests', name: 'Playwright', url: 'https://playwright.dev', lang: [], tags: ['popular', 'free'], desc: 'Tests end-to-end dans un vrai navigateur.', pros: ['Chrome, Firefox, Safari', 'Enregistreur de tests', 'Fiable'] },
  { cat: 'tests', name: 'pytest', url: 'https://docs.pytest.org', lang: ['py'], tags: ['easy', 'popular', 'free'], desc: 'Tests en Python.', pros: ['Syntaxe minimale', 'Fixtures', 'Plugins'] },
  { cat: 'tests', name: 'JUnit', url: 'https://junit.org', lang: ['java'], tags: ['popular', 'free'], desc: 'Tests en Java.', pros: ['Standard Java', 'Intégré aux IDE', 'Mature'] },
  { cat: 'tests', name: 'PHPUnit', url: 'https://phpunit.de', lang: ['php'], tags: ['popular', 'free'], desc: 'Tests en PHP.', pros: ['Standard PHP', 'Intégré à Laravel/Symfony', 'Mature'] },

  // Hébergement
  { cat: 'hosting', name: 'Vercel', url: 'https://vercel.com', lang: [], tags: ['easy', 'managed'], desc: 'Hébergement front et serverless.', pros: ['Déploiement à chaque push Git', 'Offre gratuite', 'Idéal pour Next.js'] },
  { cat: 'hosting', name: 'Netlify', url: 'https://www.netlify.com', lang: [], tags: ['easy', 'managed'], desc: 'Hébergement de sites statiques et fonctions.', pros: ['Très simple', 'Offre gratuite', 'Formulaires intégrés'] },
  { cat: 'hosting', name: 'Render', url: 'https://render.com', lang: [], tags: ['easy', 'managed'], desc: 'Hébergement de backends, bases et jobs.', pros: ['Supporte tous les langages', 'PostgreSQL hébergé', 'Offre gratuite limitée'] },
  { cat: 'hosting', name: 'Docker', url: 'https://www.docker.com', lang: [], tags: ['popular', 'free'], desc: 'Conteneurisation des applications.', pros: ['Même environnement partout', 'Déployable n\'importe où', 'Standard du marché'] },
];
