import { Router } from 'express';
import authRoutes from './auth.js';
import usersRoutes from './users.js';
import eventsRoutes from './events.js';
import mentorshipRoutes from './mentorship.js';
import opportunitiesRoutes from './opportunities.js';
import messagingRoutes from './messaging.js';

export default function apiRouter({ io, redis }) {
  const router = Router();

  router.get('/status', (req, res) => {
    res.json({ ok: true, service: 'api-gateway' });
  });

  // Route groups
  router.use('/auth', authRoutes);
  router.use('/users', usersRoutes({ io, redis }));
  router.use('/events', eventsRoutes({ io, redis }));
  router.use('/mentorship', mentorshipRoutes({ io, redis }));
  router.use('/opportunities', opportunitiesRoutes({ io, redis }));
  router.use('/messaging', messagingRoutes({ io, redis }));

  // Simple notification test via sockets
  router.post('/notify', async (req, res) => {
    const { channel = 'global', payload = {} } = req.body || {};
    io.emit(channel, payload);
    res.json({ ok: true });
  });

  return router;
}
