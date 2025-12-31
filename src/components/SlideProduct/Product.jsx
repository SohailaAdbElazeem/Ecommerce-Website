import React from 'react'
import { FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { IoCart } from "react-icons/io5";
import { FaHeart } from "react-icons/fa";
import { FaShare } from "react-icons/fa";
import { Link } from 'react-router-dom';



export default function Product({item}) {
  // console.log(item);
  

  return (
    <>   
     <div className='product'>
      <Link to={`/products/${item.id}`}>
            <div className="img-product">
        <img src={item.thumbnail} alt="" />
        </div>

        <p className="name-product">{item.title}</p>
       
        <div className="stars">
<FaStar />
<FaStar />
<FaStar />
<FaRegStarHalfStroke />
<FaRegStarHalfStroke />

        </div>

        <p className="price">$ {item.price}</p>
      </Link>


        <div className="icons">
          <span><IoCart /></span>
          <span><FaHeart /></span>
          <span><FaShare /></span>
        </div>

        
    </div>
    </>
  
  )
}
