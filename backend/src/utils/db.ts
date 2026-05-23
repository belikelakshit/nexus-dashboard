// ============================================================
// Nexus Dashboard - JSON File Database Utility
// Acts as a lightweight data layer replacing MongoDB for demo
// ============================================================

import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(__dirname, '../../data');

/**
 * Read all records from a JSON data file
 */
export function readData<T>(filename: string): T[] {
  const filePath = path.join(DATA_DIR, `${filename}.json`);
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

/**
 * Write records array back to JSON data file
 */
export function writeData<T>(filename: string, data: T[]): void {
  const filePath = path.join(DATA_DIR, `${filename}.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

/**
 * Simulates async DB latency (like a real DB round-trip)
 */
export function simulateDelay(ms = 400): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
