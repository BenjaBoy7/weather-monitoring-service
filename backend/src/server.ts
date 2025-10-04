import express from 'express';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import authRouter from './routes/auth';
import pushRouter from './routes/push';
import analyticsRouter from './routes/analytics';

import db from './db';

dotenv.config();
const app = express();
const server = http.createServer(app);
export const io = new IOServer(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRouter);
app.use('/api/weather', analyticsRouter);
app.use('/api/weather', pushRouter);

io.on('connection', (socket) => {
  console.log('client connected', socket.id);
  socket.on('disconnect', ()=>{});
});

const PORT = process.env.BACKEND_PORT || 4000;
server.listen(PORT, () => console.log(`Backend listening ${PORT}`));
