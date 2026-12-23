import express from 'express';
import analysisRoutes from './routes/analysis.routes.js';
import healthRoutes from './routes/health.routes.js';
import resumeRoutes from './routes/resume.routes.js';
import { HttpError } from './utils/HttpError.js';

const app = express();

app.disable('x-powered-by');
app.use(express.json({ limit: '100kb' }));

app.use('/api/health', healthRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/analyses', analysisRoutes);

// No route matched
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Every error ends up here. Express needs all four arguments.
app.use((error, req, res, next) => {
  const status = error.status || 500;
  // Our own messages are safe to show. Never send other internal details to the browser.
  const isSafe = error instanceof HttpError || status < 500;
  if (!isSafe) console.error(error);
  res.status(status).json({
    error: isSafe ? error.message : 'Something went wrong on the server',
  });
});

export default app;
