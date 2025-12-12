

import React from 'react'
import proDataData from '../data/proData'
import Navbar from '../components/Navbar'

const ProDataPage = () => {
  return (
    <>
      <Navbar />
      <div className='pageSection'>
        {proDataData.map((item) => (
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

export default ProDataPage