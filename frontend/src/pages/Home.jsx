import React from 'react'
import Header from '../compenents/Header'
import SpecialityMenu from '../compenents/SpecialityMenu'
import TopDoctors from '../compenents/TopDoctors'
import Banner from '../compenents/Banner'

const Home = () => {
  return (
    <div>
      <Header/>
      <SpecialityMenu/>
      <TopDoctors/>
      <Banner/>
        
    </div>
  )
}

export default Home