import HeroSection from '../components/ui/HeroSection'
import StatsSection from '../components/ui/StatsSection'
import CreatorCards from '../components/ui/CreatorCards'
import PlatformSection from '../components/ui/PlatformSection'
import BrowseByNiche from '../components/ui/BrowseByNiche'
import CampaignCTA from '../components/ui/CampaignCTA'
import FeaturesGrid from '../components/ui/FeaturesGrid'

const HomePage = () => {
  return (
    <div className="flex flex-col gap-[120px] md:gap-[180px] pb-[180px]">
      <HeroSection />
      <StatsSection />
      <CreatorCards />
      <PlatformSection />
      <BrowseByNiche />
      <CampaignCTA />
      <FeaturesGrid />
    </div>
  )
}

export default HomePage
