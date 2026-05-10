import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Creator } from '../types'

interface InfluencerState {
  creators: Creator[]
  selectedCreator: Creator | null
  loading: boolean
  error: string | null
  searchQuery: string
  selectedNiche: string | null
  selectedPlatform: string | null
}

const initialState: InfluencerState = {
  creators: [],
  selectedCreator: null,
  loading: false,
  error: null,
  searchQuery: '',
  selectedNiche: null,
  selectedPlatform: null,
}

const influencerSlice = createSlice({
  name: 'influencers',
  initialState,
  reducers: {
    setCreators: (state, action: PayloadAction<Creator[]>) => {
      state.creators = action.payload
    },
    selectCreator: (state, action: PayloadAction<Creator | null>) => {
      state.selectedCreator = action.payload
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
    },
    setSelectedNiche: (state, action: PayloadAction<string | null>) => {
      state.selectedNiche = action.payload
    },
    setSelectedPlatform: (state, action: PayloadAction<string | null>) => {
      state.selectedPlatform = action.payload
    },
  },
})

export const {
  setCreators,
  selectCreator,
  setLoading,
  setError,
  setSearchQuery,
  setSelectedNiche,
  setSelectedPlatform,
} = influencerSlice.actions

export default influencerSlice.reducer
