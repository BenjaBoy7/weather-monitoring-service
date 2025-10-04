import React, { useEffect, useState } from 'react'
import axios from 'axios'
import io from 'socket.io-client'
import { useDispatch, useSelector } from 'react-redux'
import { addReading, setAnalytics } from './slices/weatherSlice'
import { RootState } from './store'

export default function App(){
  const dispatch = useDispatch()
  const readings = useSelector((s:RootState) => s.weather.readings)
  const analytics = useSelector((s:RootState) => s.weather.analytics)
  const [token,setToken] = useState<string|null>(null)
  useEffect(()=>{
    const socket = io(window.location.origin.replace(/:\d+$/,'') + ':4000')
    socket.on('weather:update', (p:any)=> dispatch(addReading(p)))
    return ()=>{ socket.disconnect() }
  },[dispatch])
  useEffect(()=>{ if(!token) return; axios.get('/api/weather/analytics', { headers:{ Authorization:`Bearer ${token}` } }).then(r=>dispatch(setAnalytics(r.data))).catch(()=>{}) },[token,dispatch])
  return (<div style={{padding:20}}>
    <h1>Weather Monitor</h1>
    {!token && <Login onToken={setToken}/>} 
    {token && <div><h2>Analytics (24h)</h2><table border={1}><thead><tr><th>City</th><th>Min °C</th><th>Max °C</th><th>Avg Humidity</th></tr></thead><tbody>{analytics.map((a:any)=>(<tr key={a.city_name}><td>{a.city_name}</td><td>{a.min_temp}</td><td>{a.max_temp}</td><td>{a.avg_humidity}</td></tr>))}</tbody></table>
    <h2>Live Feed</h2><ul>{readings.map((r:any,i:number)=>(<li key={i}>{r.recorded_at} — {r.city_name}: {r.temperature_c}°C / {r.humidity_percent}%</li>))}</ul></div>}
  </div>)
}

function Login({onToken}:{onToken:(t:string)=>void}){
  const [u,setU] = useState('test')
  const [p,setP] = useState('password')
  async function submit(e?:any){
    try{
      const res = await axios.post('/api/auth/login',{ username:u, password:p })
      onToken(res.data.token)
    }catch(err){ // try register
      await axios.post('/api/auth/register',{ username:u, email:u+'@example.com', password:p })
      const res = await axios.post('/api/auth/login',{ username:u, password:p })
      onToken(res.data.token)
    }
  }
  return (<div><input value={u} onChange={e=>setU(e.target.value)}/> <input value={p} onChange={e=>setP(e.target.value)}/> <button onClick={submit}>Login</button></div>)
}
