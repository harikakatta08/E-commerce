import React from 'react'
import furnitureData from '../data/furniture'

const Furniture = () => {
    const firstFiveImages=furnitureData.slice(0,5);
  return (
    <>
    <div>
        <h2>Furniture</h2>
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

export default Furniture
