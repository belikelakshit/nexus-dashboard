// ============================================================
// Nexus Dashboard - Records Service
// ============================================================

import { readData, simulateDelay } from '../utils/db';
import { Record } from '../types';

export class RecordsService {
  /**
   * Returns all dashboard records with simulated DB latency
   */
  async getAll(): Promise<Record[]> {
    await simulateDelay(500);
    return readData<Record>('records');
  }
}
