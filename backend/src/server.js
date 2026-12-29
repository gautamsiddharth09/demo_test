import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = (process.env.CLIENT_URL || '').split(',').map(v => v.trim()).filter(Boolean);

app.use(helmet());
app.use(cors({ origin(origin, callback) {
  if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) return callback(null, true);
  return callback(new Error('Origin not allowed by CORS'));
} }));
app.use(express.json({ limit: '20kb' }));
app.use(morgan('tiny'));

const examCategories = [
  { id: 'government', name: 'Government', description: 'Civil services, SSC and railway exams' },
  { id: 'banking', name: 'Banking', description: 'Banking and insurance preparation' },
  { id: 'teaching', name: 'Teaching', description: 'Teaching eligibility and recruitment exams' }
];

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'test-karo-motion-api', timestamp: new Date().toISOString() }));
app.get('/api/exam-categories', (_req, res) => res.json({ data: examCategories }));
app.get('/api/exams', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  const category = String(req.query.category || '').trim().toLowerCase();
  const exams = [
    { id: 'upsc-cse', name: 'UPSC Civil Services', category: 'government' },
    { id: 'ssc-cgl', name: 'SSC CGL', category: 'government' },
    { id: 'banking', name: 'Banking Exams', category: 'banking' },
    { id: 'railway', name: 'Railway Exams', category: 'government' }
  ].filter(item => (!q || item.name.toLowerCase().includes(q)) && (!category || category === 'all exams' || item.category === category));
  res.json({ data: exams, meta: { total: exams.length, demo: true } });
});
app.use((err, _req, res, _next) => {
  console.error(err.message);
  res.status(500).json({ error: 'Something went wrong. Please try again.' });
});
app.listen(PORT, () => console.log(`TEST KARO API listening on ${PORT}`));
