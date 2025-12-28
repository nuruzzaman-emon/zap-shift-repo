import React from "react";

import tracking from "../../../assets/live-tracking.png";
import safeDelivary from "../../../assets/safe-delivery.png";
const OnlineServices = () => {
  return (
    <div className="grid grid-cols-1 gap-5  ">
      <div className="flex items-center bg-white p-5 shadow-2xl rounded-xl text-left ">
        <div className="border-r border-dotted pr-20 border-gray-500">
          <img src={tracking} alt="" />
        </div>
        <div className="p-8">
          <h2 className="text-3xl font-bold text-accent">
            Live Parcel Tracking
          </h2>
          <p className="text-accent font-medium">
            Stay updated in real-time with our live parcel tracking feature.
            From pick-up to delivery, monitor your shipment's journey and get
            instant status updates for complete peace of mind.
          </p>
        </div>
      </div>
      <div className="flex items-center bg-white p-5 shadow-2xl rounded-xl text-left">
        <div className="border-r border-dotted pr-20 border-gray-500">
          <img src={safeDelivary} alt="" />
        </div>
        <div className="p-8">
          <h2 className="text-3xl font-bold text-accent">100% Safe Delivery</h2>
          <p className="text-accent font-medium">
            We ensure your parcels are handled with the utmost care and
            delivered securely to their destination. Our reliable process
            guarantees safe and damage-free delivery every time.
          </p>
        </div>
      </div>
      <div className="flex items-center bg-white p-5 shadow-2xl rounded-xl text-left">
        <div className="border-r border-dotted pr-20 border-gray-500">
          <img src={safeDelivary} alt="" />
        </div>
        <div className="p-8">
          <h2 className="text-3xl font-bold text-accent"> 24/7 Call Center Support</h2>
          <p className="text-accent font-medium">
            Our dedicated support team is available around the clock to assist
            you with any questions, updates, or delivery concerns—anytime you
            need us.
          </p>
        </div>
      </div>
      
    </div>
  );
};

export default OnlineServices;
