import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { getPublicQuestions, scoreQuiz, getPublicPersona } from '../shared/scoring.js';
import { PERSONAS } from '../shared/data.js';
import {
  recordResult,
  recordShare,
  getStatsSummary,
  getAllStats,
} from './store.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, name: 'What the Hell Are You?' });
});

app.get('/api/questions', (_req, res) => {
  res.json({
    total: getPublicQuestions().length,
    questions: getPublicQuestions(),
  });
});

app.get('/api/personas', (_req, res) => {
  res.json(
    Object.keys(PERSONAS)
      .map((id) => getPublicPersona(id))
      .filter(Boolean),
  );
});

app.get('/api/personas/:id', (req, res) => {
  const p = getPublicPersona(req.params.id);
  if (!p) return res.status(404).json({ error: '形象不存在。' });
  res.json(p);
});

app.post('/api/submit', (req, res) => {
  try {
    const { answers } = req.body || {};
    const result = scoreQuiz(answers);
    const stats = recordResult(result.personaId);
    res.json({
      ...result,
      stats: {
        percent: stats.percent,
        count: stats.count,
        totalResults: stats.totalResults,
        shareCount: stats.shareCount,
      },
    });
  } catch (err) {
    res.status(400).json({ error: err.message || '提交失败。' });
  }
});

app.get('/api/stats/:personaId', (req, res) => {
  const id = req.params.personaId;
  if (!PERSONAS[id]) {
    return res.status(404).json({ error: '未知形象。' });
  }
  res.json(getStatsSummary(id));
});

app.get('/api/stats', (_req, res) => {
  res.json(getAllStats());
});

app.post('/api/share', (_req, res) => {
  res.json(recordShare());
});

const dist = path.join(__dirname, '../dist');
app.use(express.static(dist));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  const index = path.join(dist, 'index.html');
  res.sendFile(index, (err) => {
    if (err) {
      res.status(404).send('请先 npm run build，或使用 npm run dev 开发模式。');
    }
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`WTHAY server http://0.0.0.0:${PORT}`);
});
