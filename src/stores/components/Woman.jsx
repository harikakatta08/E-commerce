import React from 'react'
import womanData from '../data/woman'

const Woman = () => {
    const firstFiveImages=womanData.slice(0,5);
  return (
    <>
   <div>
     <h2>Woman Wear</h2>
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

export default Woman
