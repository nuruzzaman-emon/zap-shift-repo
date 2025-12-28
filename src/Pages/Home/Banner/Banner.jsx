import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader

import bannerImg1 from "../../../assets/banner/banner1.png";
import bannerImg2 from "../../../assets/banner/banner2.png";
import bannerImg3 from "../../../assets/banner/banner3.png";

const Banner = () => {
  return (
    <Carousel autoPlay={true} infiniteLoop={true} showThumbs={false}>
      <div className="relative h-[500px] overflow-hidden">
        <img
          className="absolute inset-0 w-full h-full object-cover  z-0"
          src={bannerImg1}
        />
        <div className="absolute left-12 bottom-18  z-10 flex gap-3">
          <button className=" btn btn-primary text-accent rounded-full">
            Truck Your Parcel
          </button>
          <button className="btn btn-outline text-accent"> Be A Rider</button>
        </div>
      </div>
      <div className="relative h-[500px] overflow-hidden">
        <img className="absolute inset-0 w-full h-full  z-0" src={bannerImg2} />
        <div className="absolute left-12 bottom-18  z-10 flex gap-3">
          <button className=" btn btn-primary text-accent rounded-full">
            {" "}
            Truck Your Parcel
          </button>
          <button className="btn btn-outline text-accent"> Be A Rider</button>
        </div>
      </div>
      <div className="relative h-[500px] overflow-hidden">
        <img className="absolute inset-0 w-full h-full  z-0" src={bannerImg3} />
        <div className="absolute left-12 bottom-18  z-10 flex gap-3">
          <button className=" btn btn-primary text-accent rounded-full">
            {" "}
            Truck Your Parcel
          </button>
          <button className="btn btn-outline text-accent"> Be A Rider</button>
        </div>
      </div>
    </Carousel>
  );
};

export default Banner;
