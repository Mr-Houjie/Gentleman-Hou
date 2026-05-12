import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'db.json');

async function readData() {
  try {
    const data = await fs.readFile(dataFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return empty structure or handle error
    console.error('Error reading db.json:', error);
    return null;
  }
}

async function writeData(data: unknown) {
  try {
    await fs.writeFile(dataFilePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing db.json:', error);
    return false;
  }
}

export async function GET() {
  const data = await readData();
  if (!data) {
    return NextResponse.json({ error: 'Failed to load data' }, { status: 500 });
  }
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // In a real app, you'd want to merge specifically rather than overwrite everything,
    // or provide specific endpoints for specific updates.
    // For simplicity here, we'll assume the body contains the full updated section or structure.
    
    // However, to be safer, let's read existing first and merge.
    const currentData = await readData() || {};
    const newData = { ...currentData, ...body };
    
    const success = await writeData(newData);
    
    if (!success) {
      return NextResponse.json({ error: 'Failed to save data' }, { status: 500 });
    }
    
    return NextResponse.json({ success: true, data: newData });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}