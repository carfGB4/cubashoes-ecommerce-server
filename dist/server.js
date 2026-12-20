import { createApp } from './app.js';
import { env } from './config/env.js';
createApp().listen(env.port, () => {
    console.log(`CubaShoes API lista en http://localhost:${String(env.port)}`);
});
//# sourceMappingURL=server.js.map