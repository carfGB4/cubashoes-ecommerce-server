import type { Request, Response } from 'express';
import * as healthService from '../services/health.service.js';

export async function getHealth(_req: Request, res: Response): Promise<void> {
  res.json(await healthService.checkHealth());
}
