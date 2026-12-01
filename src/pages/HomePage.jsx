import Hero from '../components/Hero'
import SipnIntro from '../components/sipn/SipnIntro'
import SipnStory from '../components/sipn/SipnStory'
import GithubSection from '../components/GithubSection'
import Coursework from '../components/Coursework'

function HomePage() {
  return (
    <>
      <Hero />
      <SipnIntro />
      <SipnStory />
      <GithubSection />
      <Coursework />
    </>
  )
}

export default HomePage
