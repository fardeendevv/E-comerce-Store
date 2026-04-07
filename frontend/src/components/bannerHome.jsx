import React from 'react'
import { bannerHomeStyles } from "../assets/dummyStyles.js"
import Navbar from './Navbar.jsx'

const BannerHome = () => {
  return (
    <div className={bannerHomeStyles.container}>
        <div className={bannerHomeStyles.navbarWrapper}>
          <Navbar />

        </div>
    </div>
  )
}

export default BannerHome