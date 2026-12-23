import mongoose from 'mongoose';
import { env } from './env.js';

const RETRY_DELAY_MS = 10_000;

// Fail straight away when the database is down, instead of queueing queries.
mongoose.set('bufferCommands', false);

// Keep trying in the background, so the server also works before MongoDB is up.
export async function connectDatabase() {
  try {
    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 3000 });
    console.log('MongoDB connected');
  } catch (error) {
    console.warn(`MongoDB not available (${error.name}). Trying again in 10 seconds.`);
    setTimeout(connectDatabase, RETRY_DELAY_MS);
  }
}

export function isDatabaseConnected() {
  return mongoose.connection.readyState === mongoose.ConnectionStates.connected;
}
