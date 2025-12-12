

import React from 'react'
import booksData from '../data/books'
import Navbar from '../components/Navbar'

const BookPage = () => {
  return (
    <>
      <Navbar />
      <div className='pageSection'>
        {booksData.map((item) => (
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

export default BookPage