import axios from 'axios';
export async function fetchCityWeather(url:string, retries=3){
  for(let i=0;i<=retries;i++){
    try{ const res = await axios.get(url, { timeout: 5000 }); return res.data; }
    catch(e){ if(i===retries) throw e; await new Promise(r=>setTimeout(r,200*(i+1))); }
  }
  throw new Error('unreachable');
}
