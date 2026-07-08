import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import { env } from '../config/env.js';

export const securityMiddleware = [
  helmet(),
  cors({
    origin: env.CORS_ORIGIN.split(','),
    credentials: true
  }),
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 200,
    standardHeaders: true,
    legacyHeaders: false
  })
] as const;
