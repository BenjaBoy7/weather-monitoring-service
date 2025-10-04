import { Router } from 'express';
import db from '../db';
import { io } from '../server';
const router = Router();

router.post('/push', async (req, res) => {
  const { city_name, temperature_c, humidity_percent, recorded_at } = req.body;
  if(!city_name) return res.status(400).send({ error: 'Missing' });
  try{
    await db('weather_readings').insert({ city_name, temperature_c, humidity_percent, recorded_at });
    io.emit('weather:update', { city_name, temperature_c, humidity_percent, recorded_at });
    res.send({ ok:true });
  }catch(err){ console.error(err); res.status(500).send({ error:'db' }); }
});

export default router;
