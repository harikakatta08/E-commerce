import React from 'react'
import booksData from '../data/books'

const Books = () => {
    const firstFiveImages=booksData.slice(0,5);
  return (
   <>
   <div>
    <h2>Books</h2>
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

export default Books
