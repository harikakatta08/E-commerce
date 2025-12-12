

import React from 'react'
import furnitureData from '../data/furniture'
import Navbar from '../components/Navbar'

const FurniturePage = () => {
  return (
    <>
      <Navbar />
      <div className='pageSection'>
        {furnitureData.map((item) => (
          <div key={item.id}>
            <div className="pageImg">
              <img src={item.image} alt="" />
            </div>
            <div className="proModel">
              {item.company}, {item.model}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default FurniturePage