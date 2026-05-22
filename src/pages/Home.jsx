import HeroSlider from '../components/sections/HeroSlider'
import VisionSection from '../components/sections/VisionSection'
// import GovernanceHighlights from '../components/sections/GovernanceHighlights'
import TeamSection from '../components/sections/TeamSection'
import FunctionHallShowcase from '../components/sections/FunctionHallShowcase'
import SocialFeedSection from '../components/sections/SocialFeedSection'
import StoresGridSection from '../components/sections/StoresGridSection'
import RequestFormSection from '../components/sections/RequestFormSection'

function Home() {
  return (
    <>
      <HeroSlider />
      <VisionSection />
      {/* <GovernanceHighlights /> */}
      <TeamSection />
      <FunctionHallShowcase />
      <SocialFeedSection />
      <StoresGridSection />
      <RequestFormSection />
    </>
  )
}

export default Home
