import { configureStore } from '@reduxjs/toolkit'
import auth from './slices/authSlice'
import weather from './slices/weatherSlice'
export const store = configureStore({ reducer: { auth, weather } })
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
