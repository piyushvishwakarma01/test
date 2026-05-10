import { useAppSelector } from '../../../hooks/useAppDispatch'

export const useInfluencers = () => {
  const { creators, loading, error, searchQuery, selectedNiche, selectedPlatform } = useAppSelector(
    (state) => state.influencers
  )

  const filteredCreators = creators.filter((creator) => {
    const matchesSearch = creator.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesNiche = !selectedNiche || creator.category === selectedNiche
    const matchesPlatform = !selectedPlatform || creator.platform === selectedPlatform
    return matchesSearch && matchesNiche && matchesPlatform
  })

  return { creators: filteredCreators, loading, error }
}
