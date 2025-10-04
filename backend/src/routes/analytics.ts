import { Router } from 'express';
import db from '../db';
import { authMiddleware } from '../auth/middleware';
const router = Router();

router.get('/analytics', authMiddleware, async (req, res) => {
  try {
    const rows = await db('weather_readings')
      .select('city_name')
      .min('temperature_c as min_temp')
      .max('temperature_c as max_temp')
      .avg('humidity_percent as avg_humidity')
      .where('recorded_at', '>=', db.raw('NOW() - INTERVAL 24 HOUR'))
      .groupBy('city_name');
    const result = rows.map((r: any) => ({
      city_name: r.city_name,
      min_temp: Number(r.min_temp),
      max_temp: Number(r.max_temp),
      avg_humidity: Number(Number(r.avg_humidity).toFixed(2))
    }));
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: 'Server' });
  }
});

export default router;
