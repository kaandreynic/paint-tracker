import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'paints.json');

function readDb() {
  try {
    if (!fs.existsSync(dbPath)) { fs.writeFileSync(dbPath, '[]', 'utf8'); return []; }
    return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  } catch (e) { return []; }
}

function writeDb(data) { fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8'); }

export function getAllPaints() {
  return readDb().sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

export function addPaint(paint) {
  const paints = readDb();
  paint.created_at = new Date().toISOString();
  paint.updated_at = new Date().toISOString();
  paints.push(paint);
  writeDb(paints);
  return paint;
}

export function updatePaint(id, updates) {
  const paints = readDb();
  const index = paints.findIndex(p => p.id === id);
  if (index === -1) throw new Error('Not found');
  paints[index] = { ...paints[index], ...updates, id: paints[index].id, photo_url: paints[index].photo_url, created_at: paints[index].created_at, updated_at: new Date().toISOString() };
  writeDb(paints);
  return paints[index];
}

export function deletePaint(id) {
  writeDb(readDb().filter(p => p.id !== id));
}