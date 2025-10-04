import { Router } from 'express';
import db from '../db';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const router = Router();

// Explicit type assertion for TypeScript
const SECRET = process.env.JWT_SECRET as string;
const EXPIRES_IN = process.env.JWT_EXPIRES_IN as string || '7d';

router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) return res.status(400).send({ error: 'Missing' });

  try {
    const hash = await bcrypt.hash(password, 10);
    const [id] = await db('users').insert({ username, email, password_hash: hash });

    // JWT sign with correct typing
    const token = jwt.sign({ id, username }, SECRET, { expiresIn: EXPIRES_IN as jwt.SignOptions['expiresIn'] });
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: 'User create failed' });
  }
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await db('users').where('username', username).first();
  if (!user) return res.status(401).send({ error: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).send({ error: 'Invalid credentials' });

  const token = jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: EXPIRES_IN as jwt.SignOptions['expiresIn'] });
  res.json({ token });
});

export default router;
