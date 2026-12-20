import * as healthRepository from '../repositories/health.repository.js';

export interface HealthStatus {
  status: 'ok';
  service: string;
}

export async function checkHealth(): Promise<HealthStatus> {
  await healthRepository.ping();
  return { status: 'ok', service: 'cubashoes-api' };
}
