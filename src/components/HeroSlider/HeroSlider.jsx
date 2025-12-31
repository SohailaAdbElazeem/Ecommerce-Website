// import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
// / Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import bannerHero1 from "../../assets/images/banner_Hero1.jpg";
import bannerHero2 from "../../assets/images/banner_Hero2.jpg";
import bannerHero3 from "../../assets/images/banner_Hero3.jpg";
import { Link } from "react-router-dom";
export default function HeroSlider() {
  return (
    <div>
      <div className="hero">
        <div className="container">
          <Swiper
            loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            modules={[Autoplay, Pagination]}
            pagination={true}
            className="mySwiper"
          >
            <SwiperSlide>
              <div className="content">
                <h4>Introduceing the new</h4>
                <h3>
                  Microsoft Box <br /> 360 controller
                </h3>
                <p>Lorem ipsum dolor sit amet consectetur.</p>
                <Link to="/" className="btn">
                  Show Now
                </Link>
              </div>
              <img src={bannerHero1} alt="bannerHero1" />
            </SwiperSlide>

            <SwiperSlide>
              <div className="content">
                <h4>Introduceing the new</h4>
                <h3>
                  Microsoft Box <br /> 360 controller
                </h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                <Link to="/" className="btn">
                  Show Now
                </Link>
              </div>
              <img src={bannerHero2} alt="bannerHero2" />
            </SwiperSlide>

            <SwiperSlide>
              <div className="content">
                <h4>Introduceing the new</h4>
                <h3>
                  Microsoft Box <br /> 360 controller
                </h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                <Link to="/" className="btn">
                  Show Now
                </Link>
              </div>
              <img src={bannerHero3} alt="bannerHero3" />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
}
