import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import "./ProductDetails.css";
import { FaShoppingCart } from "react-icons/fa";
import { FaShare } from "react-icons/fa";

import { FaHeart } from "react-icons/fa";
import SlideProduct from "../../components/SlideProduct/SlideProduct";
export default function ProductDetails() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reProducts, setReProduct] = useState([]);
  const [loadingReProduct, setloadingReProduct] = useState(true);

  const { id } = useParams();
  const getSingleProduct = async () => {
    let { data } = await axios.get(`https://dummyjson.com/products/${id}`);
    setProduct(data);
    setLoading(false);
  };

  useEffect(() => {
    getSingleProduct();
  }, [id]);
  useEffect(() => {
    if (!product) return;

    const getProductByCategory = async () => {
      try {
        const { data } = await axios.get(
          `https://dummyjson.com/products/category/${product.category}`
        );
        const related = data.products.filter((p) => p.id !== product.id);
        setReProduct(related);
        setloadingReProduct(false);
      } catch (err) {
        console.error(err);
      }
    };

    getProductByCategory();
  }, [product?.category]);
  console.log(reProducts);

  //  console.log(product);
  if (loading) {
    return <p>loading..............</p>;
  }
  if (!product) {
    return <p>product not found</p>;
  }
  return (
   <div>
     <div className="item-details">
      <div className="container">
        <div className="imgs-item">
          <div className="big-img">
            <img id="bigImg" src={product.thumbnail} alt={product.title} />
          </div>
          <div className="small-img">
            {product.images.map((smImg, index) => {
              return (
                <img
                  key={index}
                  src={smImg}
                  alt={product.title}
                  onClick={() => {
                    document.getElementById("bigImg").src = smImg;
                  }}
                />
              );
            })}
          </div>
        </div>

        <div className="details-item">
          <h1 className="name">{product.title}</h1>
          <div className="stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaRegStarHalfStroke />
            <FaRegStarHalfStroke />
          </div>

          <p className="price">${product.price}</p>
          <h5>
            Avalibility <span>{product.availabilityStatus}</span>
          </h5>
          <h5>
            Brand <span>{product.brand}</span>
          </h5>
          <p className="description">{product.description}</p>
          <h5 className="stock">
            <span>Harry Up Only {product.stock} products in stack</span>
          </h5>
          <button className="btn">
            Add to Cart <FaShoppingCart />
          </button>
          <div className="icons">
            <span>
              <FaHeart />
            </span>
            <span>
              <FaShare />
            </span>
          </div>
        </div>

        
      </div>
    </div>

    {
      loadingReProduct?(<p>loading..............</p>):
      <SlideProduct
       key={product.category}
          title={product.category.replace("-", " ")}
          data={reProducts}
          />
    }
   </div>


  );
}
