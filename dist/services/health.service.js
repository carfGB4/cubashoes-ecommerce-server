import * as healthRepository from '../repositories/health.repository.js';
export async function checkHealth() {
    await healthRepository.ping();
    return { status: 'ok', service: 'cubashoes-api' };
}
//# sourceMappingURL=health.service.js.map