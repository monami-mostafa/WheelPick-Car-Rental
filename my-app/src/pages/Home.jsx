import React from 'react'
import Hero from '../components/Hero'
import FeaturedSection from '../components/FeaturedSection'
import HowItWorks from '../components/HowItWorks'
import CategorySection from '../components/CategorySection'
import WhyChooseUs from '../components/WhyChooseUs'
import Banner from '../components/Banner'
import Testimonial from '../components/Testimonial'
import FAQ from '../components/FAQ'
import Newsletter from '../components/Newsletter'

const Home = () => {
  return (
    <>
      <Hero />
      <HowItWorks />
      <FeaturedSection />
      <CategorySection />
      <WhyChooseUs />
      <Banner />
      <Testimonial />
      <FAQ />
      <Newsletter />
    </>
  )
}

export default Home
