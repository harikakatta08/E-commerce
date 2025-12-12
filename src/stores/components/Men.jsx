import React from 'react'
import menData from '../data/men'

const Men = () => {
    const firstFiveImages=menData.slice(0,5);
  return (
    <>
   <div>
     <h2>Menswear</h2>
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

export default Men;
