import Hero from '../components/Hero'
import SipnIntro from '../components/sipn/SipnIntro'
import SipnStory from '../components/sipn/SipnStory'
import RealScreens from '../components/sipn/RealScreens'
import SeatLab from '../components/sipn/SeatLab'
import GithubSection from '../components/GithubSection'
import Coursework from '../components/Coursework'

function HomePage() {
  return (
    <>
      <Hero />
      <SipnIntro />
      <SipnStory />
      <RealScreens />
      <SeatLab />
      <GithubSection />
      <Coursework />
    </>
  )
}

export default HomePage
