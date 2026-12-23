import { Router } from 'express';
import { isDatabaseConnected } from '../config/db.js';

const router = Router();

// GET /api/health
router.get('/', (req, res) => {
  res.json({
    status: 'ok',
    database: isDatabaseConnected() ? 'connected' : 'disconnected',
  });
});

export default router;
