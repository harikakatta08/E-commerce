

import React from 'react'
import computersData from '../data/computers'
import Navbar from '../components/Navbar'

const ComputersPage = () => {
  return (
    <>
      <Navbar />
      <div className='pageSection'>
        {computersData.map((item) => (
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

export default ComputersPage