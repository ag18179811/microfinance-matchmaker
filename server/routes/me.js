// The signed-in user's own settings. Scoped to req.userId.

import { Router } from 'express';
import pool from '../db/connection.js';

const router = Router();

router.get('/prefs', async (req, res) => {
  const { rows } = await pool.query('SELECT email, email_reminders_enabled, onboarding_seen FROM profiles WHERE id = $1', [req.userId]);
  res.json({
    email: rows[0]?.email || null,
    emailRemindersEnabled: rows[0] ? rows[0].email_reminders_enabled !== false : true,
    onboardingSeen: rows[0]?.onboarding_seen === true,
  });
});

router.put('/prefs', async (req, res) => {
  const enabled = req.body?.emailRemindersEnabled;
  if (typeof enabled !== 'boolean') return res.status(400).json({ error: 'emailRemindersEnabled must be a boolean' });
  await pool.query(
    `INSERT INTO profiles (id, email_reminders_enabled) VALUES ($1, $2)
     ON CONFLICT (id) DO UPDATE SET email_reminders_enabled = EXCLUDED.email_reminders_enabled`,
    [req.userId, enabled]
  );
  res.json({ emailRemindersEnabled: enabled });
});

// Marks the guided walkthrough as seen, so it never auto-opens again for
// this owner on any device. Fire-and-forget from the client: whether they
// finished it or closed it early, either way it shouldn't reappear.
router.post('/onboarding-seen', async (req, res) => {
  await pool.query(
    `INSERT INTO profiles (id, onboarding_seen) VALUES ($1, true)
     ON CONFLICT (id) DO UPDATE SET onboarding_seen = true`,
    [req.userId]
  );
  res.json({ onboardingSeen: true });
});

export default router;
