

import React from 'react'
import  tvData from '../data/tv'
import Navbar from '../components/Navbar'

const TvPage = () => {
  return (
    <>
      <Navbar />
      <div className='pageSection'>
        {tvData.map((item) => (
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

export default TvPage