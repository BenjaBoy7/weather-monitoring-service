require('dotenv').config();
const axios = require('axios');
const io = require('socket.io-client');
const OWM = process.env.OWM_API_KEY;
const BACKEND = process.env.BACKEND_URL || 'http://backend:4000';
const CITIES = (process.env.CITIES||'London,Dubai,Tokyo').split(',');
const INTERVAL = parseInt(process.env.INTERVAL_MINUTES||'10',10) * 60 * 1000;
const socket = io(BACKEND, { reconnection: true });

async function fetchCity(city, retries=3){
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${OWM}`;
  for(let i=0;i<=retries;i++){
    try{
      const res = await axios.get(url, { timeout: 8000 });
      return res.data;
    }catch(err){
      if(i===retries) throw err;
      await new Promise(r=>setTimeout(r, 500*(i+1)));
    }
  }
}

async function ingestOnce(){
  for(const city of CITIES){
    try{
      const data = await fetchCity(city);
      const payload = {
        city_name: city,
        temperature_c: data.main.temp,
        humidity_percent: data.main.humidity,
        recorded_at: new Date().toISOString()
      };
      // push to backend REST for persistence
      try{
        await axios.post(`${BACKEND}/api/weather/push`, payload, { timeout: 5000 });
      }catch(e){
        // fallback: emit to socket
        socket.emit('weather:new', payload);
      }
      console.log('ingested', payload);
    }catch(e){
      console.error('failed', city, e.message || e);
    }
  }
}

async function start(){
  await ingestOnce();
  setInterval(ingestOnce, INTERVAL);
}

socket.on('connect', ()=>console.log('ingester connected to backend socket'));
socket.on('connect_error', (e)=>console.error('socket connect error', e.message));
start().catch(e=>{ console.error(e); process.exit(1); });
