import http from 'http';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { createClient } from 'redis';
import { Server as SocketIOServer } from 'socket.io';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import apiRouter from './routes/index.js';
import { setupWebSocketHandlers } from './websocket/handlers.js';

dotenv.config({ path: process.env.BACKEND_ENV_PATH || '.env' });

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/alumni_connect';
const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';

async function main() {
  const app = express();
  const server = http.createServer(app);
  const io = new SocketIOServer(server, {
    cors: { origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:5173','http://localhost:5174'], credentials: true }
  });

  // Security & middleware
  app.use(helmet());
  app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:5173','http://localhost:5174'], credentials: true }));
  app.use(express.json({ limit: '1mb' }));
  app.use(morgan('dev'));
  app.use(rateLimit({ windowMs: 60_000, max: 300 }));

  // DB connections
  await mongoose.connect(MONGO_URI, { dbName: 'alumni_connect' });
  const redis = createClient({ url: REDIS_URL });
  redis.on('error', (e) => console.error('Redis error', e));
  await redis.connect();

  // Health check
  app.get('/api/health', async (req, res) => {
    const mongoOK = mongoose.connection.readyState === 1;
    const redisOK = await redis.ping().then(() => true).catch(() => false);
    res.json({ ok: true, mongoOK, redisOK, time: new Date().toISOString() });
  });

  // API routes
  app.use('/api', apiRouter({ io, redis }));

  // Setup WebSocket handlers
  setupWebSocketHandlers(io, redis);

  server.listen(PORT, () => {
    console.log(`Backend listening on http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error('Backend failed to start', err);
  process.exit(1);
});
