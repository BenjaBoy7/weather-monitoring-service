import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
export const login = createAsyncThunk('auth/login', async (creds:{username:string,password:string}) => {
  const res = await axios.post('/api/auth/login', creds)
  return res.data.token
})
const slice = createSlice({ name:'auth', initialState:{ token:null as string|null, loading:false }, reducers:{ logout:(s)=>{ s.token = null } }, extraReducers:(b)=>{ b.addCase(login.fulfilled,(s,a)=>{ s.token = a.payload; s.loading=false }); b.addCase(login.pending,(s)=>{ s.loading=true }); b.addCase(login.rejected,(s)=>{ s.loading=false }) } })
export const { logout } = slice.actions
export default slice.reducer
