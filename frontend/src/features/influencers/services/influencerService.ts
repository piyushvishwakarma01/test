import apiClient from '../../api/axios'
import { ENDPOINTS } from '../../api/endpoints'
import type { Creator } from '../influencers/types'

export const influencerService = {
  getAll: async (): Promise<Creator[]> => {
    const response = await apiClient.get(ENDPOINTS.INFLUENCERS.LIST)
    return response.data
  },
  getById: async (id: string): Promise<Creator> => {
    const response = await apiClient.get(ENDPOINTS.INFLUENCERS.GET(id))
    return response.data
  },
  search: async (query: string): Promise<Creator[]> => {
    const response = await apiClient.get(ENDPOINTS.INFLUENCERS.SEARCH, { params: { q: query } })
    return response.data
  },
}
