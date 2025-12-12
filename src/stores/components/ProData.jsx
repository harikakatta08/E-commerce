import React from 'react'
import proDataData from '../data/proData'

const ProData = () => {
    const firstFiveImages=proDataData.slice(0,5);
  return (
    <>
    <div>
        <h2>Mobile</h2>
    </div>
    <div>
      <div className='proSection'>
      {
      firstFiveImages.map((item) => {
        return (
          <div className='imgBox' key={item.id}>
            <img className='proImage' src={item.image} alt="" />
          </div>
        )
      })}
    </div>
    </div>
    </>
  )
}

export default ProData
