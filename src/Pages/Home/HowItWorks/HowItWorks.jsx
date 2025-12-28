import React, { useEffect, useState } from "react";
import { BsTruck } from "react-icons/bs";

const HowItWorks = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/procedure.json")
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        // console.log(data);
      });
  }, []);

  return (
    <div className="my-8 ">
      <h2 className="text-2xl font-bold text-start">How it Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-5 gap-3">
        {data.map((service) => (
          <div key={service.id} className="bg-white p-5 shadow-xl text-left">
            <BsTruck size={40} />
            <h3 className="font-bold text-lg text-para my-5">
              {service.title}
            </h3>
            <p className="text-info">{service.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowItWorks;
