import React from 'react'
import computerData from '../data/computers'

const Computers = () => {
    const firstFiveImages=computerData.slice(0,5);
  return (
    <>
   <div>
     <h2>Computers</h2>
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

export default Computers
