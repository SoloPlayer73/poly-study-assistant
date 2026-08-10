# Poly Study Assistant — Prototype v0.1

Prototype fonctionnel: colle des notes de cours (ou uploade un PDF), génère un résumé,
des flashcards, ou un examen pratique via l'API Claude.

## Installation

1. Assure-toi d'avoir Node.js installé (v18+): https://nodejs.org
2. Ouvre un terminal dans ce dossier et installe les dépendances:
   ```
   npm install
   ```
3. Copie `.env.example` en `.env`:
   ```
   cp .env.example .env
   ```
4. Ouvre `.env` et remplace la valeur par ta vraie clé API Anthropic
   (obtiens-en une sur https://console.anthropic.com)

## Lancer le projet

```
npm start
```

Puis ouvre http://localhost:3000 dans ton navigateur.

## Structure du projet

```
poly-study-assistant/
├── server.js          # Backend Express — appelle l'API Claude
├── public/
│   └── index.html     # Frontend (HTML/CSS/JS, pas de framework)
├── package.json
└── .env                # Ta clé API (ne JAMAIS commit ce fichier sur GitHub)
```

## Prochaines étapes suggérées

1. **Teste avec tes vraies notes de cours** de trimestre 3 — c'est le vrai test.
2. **Ajuste les prompts** dans `server.js` (objet `PROMPTS`) selon la qualité des résultats.
3. **Fais tester par 5-10 collègues** avant d'ajouter d'autres features.
4. Une fois validé, ajoute:
   - Authentification (Supabase Auth ou Clerk)
   - Limite d'appels gratuits par utilisateur
   - Paiement (Stripe) pour un accès illimité
   - Déploiement (Vercel ou Railway sont simples pour ce genre de projet)

## Important — sécurité

- Ne commit JAMAIS ton fichier `.env` sur GitHub (il contient ta clé API secrète).
  Un fichier `.gitignore` est inclus pour l'ignorer automatiquement.
- Si tu déploies publiquement sans authentification, n'importe qui pourrait utiliser
  ta clé API et générer des coûts — ajoute au minimum une limite de requêtes avant
  de partager le lien publiquement.
