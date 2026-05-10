export const ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
  // Influencers
  INFLUENCERS: {
    LIST: '/influencers',
    GET: (id: string) => `/influencers/${id}`,
    CREATE: '/influencers',
    UPDATE: (id: string) => `/influencers/${id}`,
    DELETE: (id: string) => `/influencers/${id}`,
    SEARCH: '/influencers/search',
  },
  // Campaigns
  CAMPAIGNS: {
    LIST: '/campaigns',
    GET: (id: string) => `/campaigns/${id}`,
    CREATE: '/campaigns',
    UPDATE: (id: string) => `/campaigns/${id}`,
  },
} as const
