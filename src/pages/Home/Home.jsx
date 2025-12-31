import React, { useEffect, useState } from "react";
import HeroSlider from "../../components/HeroSlider/HeroSlider";
import "./Home.css";
import SlideProduct from "../../components/SlideProduct/SlideProduct";
import axios from "axios";
export default function Home() {
const [product,setProduct]=useState({})
const[loading,setLoading]=useState(false)
  const categories = [
    "smartphones",
    "sports-accessories",
    "laptops",
    "tablets",
    "sunglasses",
    "kitchen-accessories"
  ];
  const categoryDescriptions = {
  smartphones: "Latest smartphones with high performance and modern design.",
  "sports-accessories": "Top sports accessories to boost your training and fitness.",
  laptops: "Powerful laptops for work, study, and gaming.",
  tablets: "Smart tablets perfect for entertainment and productivity.",
  sunglasses: "Stylish sunglasses with UV protection for all occasions.",
};
 const getProductByCategory = async () => {
  setLoading(true); 
  let result = {};

  try {
    for (let category of categories) {
      const { data } = await axios.get(
        `https://dummyjson.com/products/category/${category}`
      );

      result[category] = data.products;
    }

    setProduct(result);
  } catch (error) {
    console.error("Error fetching products:", error);
  } finally {
    setLoading(false); 
  }
};

useEffect(()=>{
     getProductByCategory()     
},[])
 
  return (
    <div>
      <HeroSlider />
      
     {loading && (
      <div className="loading">
        <h2>Loading products...</h2>
      </div>
    )}

    {!loading &&
      Object.entries(product).map(([categoryName, products]) => (
        <SlideProduct
          key={categoryName}
          title={categoryName.replace("-", " ")}
          data={products}
          description={categoryDescriptions[categoryName]}
        />
      ))}
      
     
    </div>
  );
}
