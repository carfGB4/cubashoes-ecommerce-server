import cors from 'cors';
import { env } from '../config/env.js';
export const corsMiddleware = cors({
    origin(origin, callback) {
        if (!origin || env.allowedOrigins.includes(origin)) {
            callback(null, true);
            return;
        }
        callback(new Error('Origen no permitido por CORS'));
    },
    credentials: true,
});
//# sourceMappingURL=cors.middleware.js.map