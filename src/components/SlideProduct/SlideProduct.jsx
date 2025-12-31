import React from "react";
import Product from "./Product";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "./slide.css";
export default function SlideProduct({title,description,data}) {
  // console.log(data);
  
  return (
    <div className="slide-product slide">
      <div className="container">
        <div className="top-slide">
          <h2>{title}</h2>
          <p>
           {description}
          </p>
        </div>
        <Swiper
          slidesPerView={5}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, Pagination, Navigation]}
          navigation={true}
          className="mySwiper"
        >
       
        {data.map((item)=>{
          return(
            <>
               <SwiperSlide>
            <Product item={item}/>
          </SwiperSlide>
        
            </>
          )
        })}
       
        </Swiper>
      </div>
    </div>
  );
}
