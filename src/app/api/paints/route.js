import { NextResponse } from 'next/server';
import { getAllPaints, addPaint, updatePaint, deletePaint } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export async function GET() {
  return NextResponse.json(getAllPaints());
}

export async function POST(request) {
  const fd = await request.formData();
  const id = uuidv4();
  let photoUrl = null;
  const photo = fd.get('photo');
  if (photo && photo.name) {
    const bytes = await photo.arrayBuffer();
    const dir = path.join(process.cwd(), 'public', 'uploads');
    await mkdir(dir, { recursive: true });
    const fname = id + '-' + photo.name.replace(/[^a-zA-Z0-9.]/g, '_');
    await writeFile(path.join(dir, fname), Buffer.from(bytes));
    photoUrl = '/uploads/' + fname;
  }
  const paint = {
    id, photo_url: photoUrl,
    name: fd.get('name'), color: fd.get('color'),
    volume: +fd.get('volume'), quantity: +fd.get('quantity'),
    expiry_date: fd.get('expiry_date')
  };
  addPaint(paint);
  return NextResponse.json(paint, { status: 201 });
}

export async function PUT(request) {
  const data = await request.json();
  const { id, ...updates } = data;
  const updated = updatePaint(id, {
    name: String(updates.name || ''),
    color: String(updates.color || ''),
    volume: parseFloat(updates.volume) || 0,
    quantity: parseInt(updates.quantity) || 0,
    expiry_date: String(updates.expiry_date || '')
  });
  return NextResponse.json(updated);
}

export async function DELETE(request) {
  const { id } = await request.json();
  deletePaint(id);
  return NextResponse.json({ success: true });
}