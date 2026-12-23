import { rateLimit } from 'express-rate-limit';
import { HttpError } from '../utils/HttpError.js';

// Every analysis costs money, so limit how many one visitor can start.
export const analysisLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next) =>
    next(new HttpError(429, 'You have reached the limit of 10 analyses. Try again in 15 minutes')),
});
