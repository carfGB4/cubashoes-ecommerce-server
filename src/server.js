import { env } from './config/env.js';
import { createApp } from './app.js';

createApp().listen(env.port, () => {
  console.log(`CubaShoes API lista en http://localhost:${env.port}`);
});
