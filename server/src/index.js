import app from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';

app.listen(env.port, (error) => {
  if (error) {
    console.error(`Could not start on port ${env.port}: ${error.message}`);
    process.exit(1);
  }
  console.log(`Server running on http://localhost:${env.port}`);
  connectDatabase();
});
