require('dotenv').config();
const express = require('express');
const Anthropic = require('@anthropic-ai/sdk');
const multer = require('multer');
const pdfParse = require('pdf-parse');

const app = express();
const upload = multer({ storage: multer.memoryStorage() });
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

app.use(express.json({ limit: '5mb' }));
app.use(express.static('public'));

// --- Compteur d'usage ---
// "Le carnet" qui se souvient combien de fois chaque IP a généré quelque chose.
// Attention: ça se remet à zéro si tu redémarres le serveur (c'est normal pour un premier test).
const usageCounter = {};
const LIMITE_GRATUITE = 5;

// --- Prompts pour chaque mode ---
// Modifie ces prompts pour ajuster le style des résultats.
const PROMPTS = {
    resume: (notes) => `Tu es un assistant d'étude pour des étudiants en génie à Polytechnique Montréal.
Voici des notes de cours. Résume-les en points clés, organisés par section/thème.
Utilise un format clair avec des titres et des puces. Reste concis mais complet — ne perds aucun concept important.
Réponds en français.

NOTES:
${notes}`,

    flashcards: (notes) => `Tu es un assistant d'étude pour des étudiants en génie à Polytechnique Montréal.
À partir de ces notes de cours, génère entre 10 et 20 flashcards (question/réponse) qui couvrent les concepts clés.
Réponds UNIQUEMENT avec un tableau JSON valide, dans ce format exact, sans texte avant ou après:
[{"question": "...", "reponse": "..."}, ...]

NOTES:
${notes}`,

    examen: (notes) => `Tu es un assistant d'étude pour des étudiants en génie à Polytechnique Montréal.
À partir de ces notes de cours, génère un examen pratique de 8 à 12 questions, dans le style typique d'un examen intra à Polytechnique
(mélange de questions à choix multiples, questions courtes, et si pertinent des questions de calcul/application).
Pour chaque question, inclus aussi la réponse correcte à la fin, séparée clairement sous un titre "CORRIGÉ".
Réponds en français, format markdown clair.

NOTES:
${notes}`
};

// --- Route principale: génération ---
app.post('/api/generate', async (req, res) => {
    try {
        const { notes, mode } = req.body;

        // --- Vérification de la limite d'usage ---
        const ip = req.ip; // l'identifiant de la personne qui fait la requête
        const utiliseDeja = usageCounter[ip] || 0; // 0 si c'est la première fois qu'on la voit

        if (utiliseDeja >= LIMITE_GRATUITE) {
            return res.status(429).json({
                error: `Tu as atteint la limite de ${LIMITE_GRATUITE} générations gratuites. Réessaie plus tard!`
            });
        }

        if (!notes || !notes.trim()) {
            return res.status(400).json({ error: 'Aucune note fournie.' });
        }
        if (!PROMPTS[mode]) {
            return res.status(400).json({ error: 'Mode invalide.' });
        }

        // MODE_SIMULATION: si true, on ne paie rien — on retourne un faux résultat instantané.
        // Une fois que tout marche bien, on change ça à "false" pour utiliser la vraie API.
        const MODE_SIMULATION = false;

        let text;

        if (MODE_SIMULATION) {
            // Faux résultat, juste pour tester le reste du code sans payer
            text = mode === 'flashcards'
                ? '[{"question": "Ceci est une fausse question de test", "reponse": "Ceci est une fausse réponse"}]'
                : `Ceci est un FAUX résultat de test pour le mode "${mode}". Le vrai résultat de Claude apparaîtra ici une fois MODE_SIMULATION à false.`;
        } else {
            const message = await anthropic.messages.create({
                model: 'claude-sonnet-5',
                max_tokens: 4000,
                messages: [{ role: 'user', content: PROMPTS[mode](notes) }]
            });

            text = message.content
                .filter((block) => block.type === 'text')
                .map((block) => block.text)
                .join('\n');
        }

        // On enregistre que cette IP vient d'utiliser 1 génération de plus
        usageCounter[ip] = utiliseDeja + 1;

        res.json({ result: text, mode, generationsRestantes: LIMITE_GRATUITE - usageCounter[ip] });
    } catch (err) {
        console.error('Erreur API:', err);
        res.status(500).json({ error: "Erreur lors de la génération. Vérifie ta clé API et réessaie." });
    }
});

// --- Route optionnelle: upload PDF, extrait le texte ---
app.post('/api/extract-pdf', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'Aucun fichier fourni.' });
        const data = await pdfParse(req.file.buffer);
        res.json({ text: data.text });
    } catch (err) {
        console.error('Erreur extraction PDF:', err);
        res.status(500).json({ error: "Impossible d'extraire le texte du PDF." });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Serveur lancé sur http://localhost:${PORT}`);
});