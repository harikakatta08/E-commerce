

import React from 'react'
import mobileData from '../data/mobiles'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const MobilePage = () => {
  const [selectedProduct,setSelectedProduct]=useState([]);
  const companyHandler=(companyName)=>{
    if(selectedProduct.includes(companyName)){
      setSelectedProduct(selectedProduct.filter((item)=>item!==companyName));
    }else{
      setSelectedProduct([...selectedProduct,companyName]);
    }
  }

  const filterProduct=selectedProduct.length===0 ? mobileData : mobileData.filter((item)=>selectedProduct.includes(item.company));
  return (
    <>
      <Navbar />
    
    <div className="full-page">
      <div className="pro-selected">
      {mobileData.map((phone) => {
      return(
        <div className='pro-input'>
          <label>
            <input type="checkbox"
            checked={selectedProduct.includes(phone.company)}
            onChange={()=>companyHandler(phone.company)}
            />
            {phone.company}
          </label>
        </div>
      )
    })}
    </div>



      <div className='pageSection'>
        {filterProduct.map((item) => (
          <div key={item.id}>

            <Link to={`/mobiles/${item.id}`}>
            <div className="pageImg">
              <img src={item.image} alt="" />
            </div>
            </Link>

            <div className="proModel">
              {item.company}, {item.model}
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default MobilePage