

import React from 'react'
import kitchenData from '../data/kitchen'
import Navbar from '../components/Navbar'

const KitchenPage = () => {
  return (
    <>
      <Navbar />
      <div className='pageSection'>
        {kitchenData.map((item) => (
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

export default KitchenPage