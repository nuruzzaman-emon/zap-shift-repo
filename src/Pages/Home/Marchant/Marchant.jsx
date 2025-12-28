import React from "react";
import marchantLcImg from "../../../assets/location-merchant.png";
import marchantBG from "../../../assets/be-a-merchant-bg.png";
const Marchant = () => {
  return (
    <div className="relative h-[400px] my-12 bg-[#03373D] rounded-2xl ">
      <img className="absolute" src={marchantBG} alt="" />
      <div className="flex justify-between p-16 text-left">
        <div className="">
        <h2 className="text-3xl font-bold text-white">
          Merchant and Customer Satisfaction <br /> is Our First Priority
        </h2>
        <p className="font-medium text-neutral my-8">
          We offer the lowest delivery charge with the highest value along with
          100% safety of your product. Pathao courier delivers your parcels in
          every corner of Bangladesh right on time.
        </p>
        <div className="flex items-center gap-2"><button className="btn btn-primary rounded-full text-accent">
          Become a Merchant
        </button>
        <button className="btn btn-accent outline-1 outline-primary rounded-full text-primary">
          Earn with ZapShift Courier
        </button></div>
      </div>
      <div>
        <img src={marchantLcImg} alt="" />
      </div>
      </div>
    </div>
  );
};

export default Marchant;
