export interface Creator {
  id: string
  name: string
  category: string
  followers: string
  price: string
  image: string
  platform: string
  engagementRate?: number
  rating?: number
}

export interface Platform {
  name: string
  creatorCount: string
  icon: string
  bgColor: string
  borderColor: string
}

export interface Feature {
  id: number
  title: string
  description: string
  icon: string
}

export interface Stat {
  value: string
  label: string
  icon: string
}

export interface FooterColumn {
  title: string
  links: string[]
}
