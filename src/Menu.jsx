import Card from "react-bootstrap/Card";
import Slider from "react-slick";
import React from "react";
import Header from './Header';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Mfirst from './img/Mfirst.jpg';
import Msecond from './img/Msecond.jpg';
import Mthree from './img/Mthree.jpg';
import Mfour from './img/Mfour.jpg';


function Menu() {
  var settings = {
    dots: false,
    default: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: false,
          dots: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <>
    {/* <Header> */}
      <div className="our">
        <h1>Our Favourites</h1>
      </div>

      <div className="cardimage">
        <Slider {...settings}>
          <div className="text-img">
            <img src={Mfirst}  alt="" />
            <h3>Vaghar Idli</h3>
            
          </div>
          <div className="text-img">
            <img src={Msecond}  alt="" />
            <h3>Medu Vada</h3>
            
          </div>
          <div className="text-img">
            <img src={Mthree}  alt="" />
            <h3>Panchavarna Uttapam</h3>
            
          </div>
          <div className="text-img">
           <img src={Mfour}  alt="" />
            <h3>Super Paper Dosa</h3>
      
          </div>
        </Slider>
      </div>
      {/* </Header> */}
    </>
  );
}

export default Menu;
