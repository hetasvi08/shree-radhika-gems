import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';
import { env } from './config/env.js';

const startServer = async () => {
  await connectDatabase();

  const app = createApp();
  app.listen(env.API_PORT, () => {
    console.log(`Shree Radhika Gems API listening on port ${env.API_PORT}`);
  });
};

startServer().catch((error) => {
  console.error('Failed to start API server', error);
  process.exit(1);
});
