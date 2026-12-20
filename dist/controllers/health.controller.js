import * as healthService from '../services/health.service.js';
export async function getHealth(_req, res) {
    res.json(await healthService.checkHealth());
}
//# sourceMappingURL=health.controller.js.map