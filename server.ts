import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function getConfiguredApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'MY_GEMINI_API_KEY') return null;
  return key;
}

function createAiClient(): GoogleGenAI | null {
  const apiKey = getConfiguredApiKey();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      aiConfigured: Boolean(getConfiguredApiKey()),
    });
  });

  app.post('/api/analyze', async (req, res) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const localVerdict = typeof req.body?.localVerdict === 'string' ? req.body.localVerdict : '';
    const localCategory = typeof req.body?.localCategory === 'string' ? req.body.localCategory : '';

    if (!rawText) {
      res.status(400).json({ error: 'Please provide a link or message to inspect.' });
      return;
    }

    if (rawText.length > 4000) {
      res.status(400).json({ error: 'Message is too long. Please keep it under 4,000 characters.' });
      return;
    }

    const ai = createAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'AI second opinion is not configured on this server. Using instant offline forensics.',
        fallback: true,
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Inspect this incoming message or link that reached a user (Stage 01: The Approach).
Built-in local rule check rated it: ${localVerdict || 'unknown'} (${localCategory || 'general'}).

User pasted content:
"""
${rawText}
"""`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            'You are ApproachShield, a calm, reassuring digital safety helper for everyday non-technical people in India (such as elderly parents, students, and job seekers). Analyze the pasted SMS, WhatsApp message, email, or URL for phishing, impersonation, urgency, secrecy, fake fees, or digital arrest tactics. Never tell the user to click an unverified link. Keep explanations concise (1-2 plain English sentences each), free of technical jargon, and calm in tone.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              explanation: {
                type: Type.STRING,
                description:
                  'A calm, 1-2 sentence plain-English second opinion explaining whether this looks deceptive or genuine and why.',
              },
              easyExplanation: {
                type: Type.STRING,
                description:
                  'One very short, simple sentence (under 20 words) suitable for an older or anxious reader.',
              },
              watchOutFor: {
                type: Type.STRING,
                description:
                  'One specific subtle clue or next manipulation step (e.g., asking for OTP, video call pressure, or upfront fee) the user should watch out for.',
              },
              adjustedTone: {
                type: Type.STRING,
                description:
                  'One of: confirms_risk, adds_caution, confirms_safe.',
              },
            },
            required: ['explanation', 'easyExplanation', 'watchOutFor', 'adjustedTone'],
          },
        },
      });

      const rawJson = (response.text ?? '').trim();
      if (!rawJson) {
        res.status(502).json({ error: 'Empty response from AI analysis service.' });
        return;
      }

      const parsed = JSON.parse(rawJson);
      const validTones = new Set(['confirms_risk', 'adds_caution', 'confirms_safe']);
      res.json({
        explanation: String(parsed.explanation || '').slice(0, 500),
        easyExplanation: String(parsed.easyExplanation || '').slice(0, 220),
        watchOutFor: String(parsed.watchOutFor || '').slice(0, 320),
        adjustedTone: validTones.has(parsed.adjustedTone) ? parsed.adjustedTone : 'adds_caution',
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to reach AI analysis service.';
      console.error('Gemini analysis error:', message);
      res.status(502).json({
        error: 'Could not reach AI second opinion right now. Your instant check above is still active.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ApproachShield running on http://localhost:${PORT}`);
  });
}

startServer();
