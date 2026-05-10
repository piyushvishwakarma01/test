import { configureStore } from '@reduxjs/toolkit'
import influencerReducer from '../features/influencers/slices/influencerSlice'

export const store = configureStore({
  reducer: {
    influencers: influencerReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
