import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { PERSONAS } from '../shared/data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, 'data', 'stats.json');

function defaultStats() {
  const personas = {};
  for (const id of Object.keys(PERSONAS)) {
    personas[id] = 0;
  }
  return {
    shareCount: 0,
    totalResults: 0,
    personas,
  };
}

function ensureFile() {
  const dir = path.dirname(DATA_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DATA_PATH)) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(defaultStats(), null, 2), 'utf8');
  }
}

function read() {
  ensureFile();
  const raw = fs.readFileSync(DATA_PATH, 'utf8');
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    data = defaultStats();
  }
  if (!data.personas) data.personas = {};
  if (data.shareCount == null) data.shareCount = 0;
  if (data.totalResults == null) data.totalResults = 0;
  for (const id of Object.keys(PERSONAS)) {
    if (data.personas[id] == null) data.personas[id] = 0;
  }
  return data;
}

function write(data) {
  ensureFile();
  const tmp = `${DATA_PATH}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, DATA_PATH);
}

export function recordResult(personaId) {
  const data = read();
  if (data.personas[personaId] == null) data.personas[personaId] = 0;
  data.personas[personaId] += 1;
  data.totalResults += 1;
  write(data);
  return getStatsSummary(personaId, data);
}

export function recordShare() {
  const data = read();
  data.shareCount += 1;
  write(data);
  return { shareCount: data.shareCount };
}

export function getStatsSummary(personaId, data = read()) {
  const count = data.personas[personaId] || 0;
  const total = data.totalResults || 0;
  const percent = total <= 0 ? 0 : Math.round((count / total) * 1000) / 10;
  return {
    personaId,
    count,
    totalResults: total,
    percent,
    shareCount: data.shareCount,
  };
}

export function getAllStats() {
  const data = read();
  return {
    shareCount: data.shareCount,
    totalResults: data.totalResults,
    personas: data.personas,
  };
}
