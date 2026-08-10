# Poly Study Assistant

Un outil d'étude propulsé par l'IA qui transforme des notes de cours en résumés, flashcards et examens pratiques, via l'API Claude.

## Fonctionnalités

- **Résumé** — condense des notes de cours en points clés organisés
- **Flashcards** — génère automatiquement des flashcards interactives (question/réponse) à partir des notes
- **Examens pratiques** — génère des questions pratiques dans un format style examen, avec corrigé
- **Support PDF** — uploade un PDF, le texte est extrait automatiquement
- **Limitation d'usage** — système de limite d'appels par utilisateur intégré pour contrôler les coûts d'API

## Stack technique

- **Backend :** Node.js, Express
- **Frontend :** HTML/CSS/JavaScript vanille (sans framework)
- **IA :** API Claude (Anthropic)
- **Extraction PDF :** pdf-parse

## Démarrage

### Prérequis

- Node.js v18 ou supérieur
- Une clé API Anthropic (console.anthropic.com)

### Installation

```bash
git clone https://github.com/SoloPlayer73/poly-study-assistant.git
cd poly-study-assistant
npm install
```

### Configuration

Copie le fichier d'exemple des variables d'environnement et ajoute ta clé API :

```bash
cp .env.example .env
```

Ouvre ensuite `.env` et remplace la valeur d'exemple par ta vraie clé API Anthropic.

### Lancer l'application

```bash
npm start
```

L'application sera accessible à `http://localhost:3000`.

## Structure du projet

```
poly-study-assistant/
├── server.js          # Backend Express — gère les routes API et les appels à l'API Claude
├── public/
│   └── index.html     # Interface utilisateur (frontend)
├── package.json
└── .env                # Clé API (non versionné — voir .gitignore)
```

## Sécurité

- Le fichier `.env` est exclu via `.gitignore` et ne doit jamais être commit.
- Ce projet utilise actuellement une seule clé API partagée pour toutes les requêtes. En cas de déploiement public, ajouter une authentification et/ou des limites de débit plus strictes avant de partager le lien, afin d'éviter des coûts d'API imprévus.

## Feuille de route

- [ ] Comptes utilisateurs et authentification
- [ ] Stockage persistant du contenu généré
- [ ] Partage de notes entre utilisateurs par cours
- [ ] Déploiement public

## Licence

MIT
