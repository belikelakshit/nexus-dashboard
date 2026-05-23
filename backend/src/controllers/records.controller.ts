// ============================================================
// Nexus Dashboard - Records Controller
// ============================================================

import { Request, Response } from 'express';
import { RecordsService } from '../services/records.service';
import { ApiResponse } from '../types';

const recordsService = new RecordsService();

export class RecordsController {
  /**
   * GET /api/records
   * Returns all dashboard records (requires auth)
   */
  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const records = await recordsService.getAll();

      const response: ApiResponse = {
        success: true,
        data: records,
        message: `${records.length} records retrieved.`,
      };

      res.status(200).json(response);
    } catch (error) {
      const response: ApiResponse = {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch records.',
      };
      res.status(500).json(response);
    }
  }
}
