import { createSlice, PayloadAction } from '@reduxjs/toolkit'
type Reading = { city_name:string; temperature_c:number; humidity_percent:number; recorded_at:string }
const slice = createSlice({ name:'weather', initialState:{ readings:[] as Reading[], analytics:[] as any[] }, reducers:{ addReading:(s, a:PayloadAction<Reading>)=>{ s.readings.unshift(a.payload); if(s.readings.length>200) s.readings.pop() }, setAnalytics:(s,a:PayloadAction<any[]>)=>{ s.analytics=a.payload } } })
export const { addReading, setAnalytics } = slice.actions
export default slice.reducer
