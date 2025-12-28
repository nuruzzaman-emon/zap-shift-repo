import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useParams } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Loading from "../../components/Loading/Loading";

const Payment = () => {
  const { parcelId } = useParams();
  const axiosSecure = useAxiosSecure();

  const { isLoading, data: parcel } = useQuery({
    queryKey: ["parcelId", parcelId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels/${parcelId}`);
      return res.data;
    },
  });

  if (isLoading) {
    return <Loading></Loading>;
  }

  const handlePayment = async () => {
    const paymentInfo = {
      parcelName: parcel.parcelName,
      parcelId: parcel._id,
      senderEmail: parcel.senderEmail,
      cost: parcel.cost,
    };

    const res = await axiosSecure.post("/payment-checkout/session",paymentInfo);
    window.location.href = res.data.url;
    console.log(res.data);
  };

  return (
    <div>
      <h2 className="text-4xl font-bold text-accent">
        Please Pay <span className="text-orange-600">{parcel.cost}tk</span> for{" "}
        {parcel.parcelName}
      </h2>
      <button onClick={handlePayment} className="text-accent btn btn-primary">
        Pay
      </button>
    </div>
  );
};

export default Payment;
