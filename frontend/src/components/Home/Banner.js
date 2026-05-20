import React from "react";
import { Carousel } from "antd";

import Banner1 from "../../assets/banner1.jpg";
import Banner2 from "../../assets/banner2.jpg";
import Banner3 from "../../assets/banner3.jpg";

const Banner = () => {
  return (
    <Carousel autoplay>

      {[Banner1, Banner2, Banner3].map((img, index) => (
        
        <div key={index}>
          
          <div
            style={{
              width: "100%",
              height: "500px",
              overflow: "hidden"
            }}
          >
            <img
              src={img}
              alt={`banner-${index}`}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover"
              }}
            />
          </div>

        </div>

      ))}

    </Carousel>
  );
};

export default Banner;