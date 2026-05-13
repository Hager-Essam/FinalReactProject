import React from 'react'
import Hero from '../components/Hero'
import FeaturedCategory from '../components/FeaturedCategory'
import Banners from '../components/Banners'
import PopularProducts from '../components/PopularProducts'
import LastSection from '../components/LastSection'

function Home() {
  return (
    <div>
      <Hero />
      <FeaturedCategory />
      <Banners />
      <PopularProducts />
      <LastSection />
    </div>
  )
}

export default Home
