import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const distDir = path.resolve(__dirname, 'dist');

app.use(express.json());

// Non-blocking runtime status check (reports whether optional AI keys exist)
app.get('/api/status', (_req, res) => {
  const hasGeminiKey = Boolean(
    process.env.GEMINI_API_KEY &&
      process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY' &&
      process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here'
  );
  const hasOpenAiKey = Boolean(
    process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_key_here'
  );

  res.json({
    ok: true,
    mode: hasGeminiKey || hasOpenAiKey ? 'ai-enhanced' : 'offline-demo',
    notice:
      hasGeminiKey || hasOpenAiKey
        ? 'Connected'
        : 'API key not set — running in offline/demo mode',
  });
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'SchemeSaathi' });
});

if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
} else {
  app.get('*', (_req, res) => {
    res
      .status(503)
      .send('Production build not found. Run "npm run build" first.');
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`SchemeSaathi server listening on http://0.0.0.0:${PORT}`);
});
