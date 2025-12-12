import React from 'react'
import fridgeData from '../data/fridge'

const Fridge = () => {
    const firstFiveImages=fridgeData.slice(0,5);
  return (
    <>
   <div>
     <h2>Refrigerator</h2>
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

export default Fridge
