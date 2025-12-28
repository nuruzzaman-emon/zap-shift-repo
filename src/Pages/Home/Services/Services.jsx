import React, { useEffect, useState } from "react";
import groupImg from "../../../assets/group.png";

const Services = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("services.json")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        // console.log(data);
      });
  }, []);

  return (
    <div className="bg-accent py-24 px-6 rounded-3xl mb-16">
      <h2 className="text-5xl font-bold text-white text-center">
        Our Services
      </h2>
      <p className="text-center font-medium text-neutral my-5">
        Enjoy fast, reliable parcel delivery with real-time tracking and zero
        hassle. From personal packages to business shipments — we deliver on
        time, every time.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.map((data) => (
          <div
            key={data.id}
            className="bg-white p-5 shadow-xl text-center rounded-2xl hover:bg-primary"
          >
            <div className="w-20 h-20 flex items-center rounded-full mx-auto bg-gray-200">
              <img className="mx-auto" src={groupImg} alt="" />
            </div>
            <h3 className="font-bold text-lg text-para my-3">{data.title}</h3>
            <p className="text-info font-medium">{data.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
