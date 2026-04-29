import React from 'react'
import MenuHero from './MenuHero'
import MenuTabs from './MenuTabs'
import MenuVideo from './MenuVideo'
import BestDealMenu from './BestDealMenu'
import Brochure from './Brochure'
import ReviewSlider from './ReviewSlider'
import PrivateDining from './PrivateDining'

const Menu = () => {
  return (
    <div>
         <MenuHero />
      <MenuTabs />
      <MenuVideo />
      <BestDealMenu />
      <Brochure />
      <ReviewSlider />
      <PrivateDining />
    </div>
  )
}

export default Menu
