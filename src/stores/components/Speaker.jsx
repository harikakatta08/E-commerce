import React from 'react'
import speakerData from '../data/speaker'

const Speaker = () => {
    const firstFiveImages=speakerData.slice(0,5);
  return (
    <>
   <div>
     <h2>Speakers</h2>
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

export default Speaker
