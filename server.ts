import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

interface ImagePayload {
  mimeType: string;
  data: string;
}

interface VerifyRequestBody {
  images: ImagePayload[];
  targetExercises: number;
  requiredExercises: number;
  language: 'he' | 'ar' | 'en';
}

const LANGUAGE_NAMES: Record<'he' | 'ar' | 'en', string> = {
  he: 'Hebrew (natural, encouraging Israeli student tone)',
  ar: 'Arabic (clear, encouraging student tone)',
  en: 'English (clear, encouraging student tone)',
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '25mb' }));

  app.post('/api/verify-exercises', async (req, res) => {
    try {
      const { images, targetExercises, requiredExercises, language = 'he' } =
        req.body as VerifyRequestBody;

      if (!Array.isArray(images) || images.length === 0) {
        res.status(400).json({ error: 'At least one photo is required for verification.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({
          error: 'GEMINI_API_KEY is not configured on the server.',
        });
        return;
      }

      const safeTarget = Math.max(1, Number(targetExercises) || 1);
      const safeRequired = Math.max(1, Number(requiredExercises) || Math.ceil(safeTarget / 2));
      const langLabel = LANGUAGE_NAMES[language] ?? LANGUAGE_NAMES.en;

      const imageParts = images.slice(0, 6).map((img) => ({
        inlineData: {
          mimeType: img.mimeType || 'image/jpeg',
          data: img.data,
        },
      }));

      const promptText = `You are LockStudin's study exercise verifier helping a student unlock their phone early after completing at least 50% of their planned homework or exam prep exercises.

Context:
- Planned total exercises: ${safeTarget}
- Minimum completed exercises required for 50% early unlock: ${safeRequired}
- Number of notebook/worksheet pages submitted: ${imageParts.length}

Inspect all submitted photos carefully:
1. Check whether the photos show genuine study work, homework, written solutions, math/science problems, essay paragraphs, flashcards, or textbook exercises with student writing/answers.
2. Estimate how many distinct completed exercises/questions/problems are visibly solved across all submitted pages combined (do not double-count if the same page appears twice).
3. Determine if the student met the threshold: detectedExercises >= ${safeRequired} AND isStudyWork is true.
4. Write a short, polite, encouraging 1–2 sentence feedback message in ${langLabel}. If verified, congratulate them briefly. If not verified or fewer than ${safeRequired} exercises are visible, gently explain how many solved exercises were detected and how many more are needed (or ask for a clearer photo of completed notebook work).`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: {
          parts: [...imageParts, { text: promptText }],
        },
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isStudyWork: {
                type: Type.BOOLEAN,
                description:
                  'True if the submitted images genuinely show homework, notebook work, or solved study exercises.',
              },
              detectedExercises: {
                type: Type.INTEGER,
                description:
                  'Estimated count of visibly completed exercises/problems across all submitted pages.',
              },
              verified: {
                type: Type.BOOLEAN,
                description:
                  'True only if isStudyWork is true and detectedExercises >= requiredExercises.',
              },
              summaryNote: {
                type: Type.STRING,
                description:
                  'Short polite 1-2 sentence explanation in the requested language.',
              },
            },
            required: ['isStudyWork', 'detectedExercises', 'verified', 'summaryNote'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      const parsed = JSON.parse(rawText) as {
        isStudyWork: boolean;
        detectedExercises: number;
        verified: boolean;
        summaryNote: string;
      };

      const detectedExercises = Math.max(0, Math.round(Number(parsed.detectedExercises) || 0));
      const isStudyWork = Boolean(parsed.isStudyWork);
      const verified = isStudyWork && detectedExercises >= safeRequired;

      res.json({
        isStudyWork,
        detectedExercises,
        requiredExercises: safeRequired,
        targetExercises: safeTarget,
        verified,
        summaryNote: parsed.summaryNote || '',
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to verify notebook photos with AI.';
      console.error('Exercise verification error:', message);
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LockStudin server listening on http://localhost:${PORT}`);
  });
}

startServer();
