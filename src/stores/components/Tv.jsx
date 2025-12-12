import React from 'react'
import tvData from '../data/tv'

const Tv = () => {
    const firstFiveImages=tvData.slice(0,5);
  return (
    <>
   <div>
     <h2>TVs</h2>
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

export default Tv
