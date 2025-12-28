import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [paymentInfo, setPaymentInfo] = useState({});
  const sessionId = searchParams.get("session_id");
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    if (sessionId) {
      axiosSecure
        .patch(`payment/success?session_id=${sessionId}`)
        .then((res) => {
          setPaymentInfo({
            trackingId: res.data.trackingId,
            transactionId: res.data.transactionId,
          });
        });
    }
  }, [sessionId, axiosSecure]);

  return (
    <div className="space-y-3">
      <h2 className="text-4xl font-bold text-accent">Payment Succesfull</h2>
      <p className="text-2xl font-medium">
        Your transaction ID is = {" "}
        <span className="text-orange-500 font-bold">
          {paymentInfo.transactionId}
        </span>
      </p>
      <p className="text-2xl font-medium">
        Your tracking ID is ={" "}
        <span className="text-orange-500 font-bold">
          {" "}
          {paymentInfo.trackingId}
        </span>
      </p>
      <Link to={"/"} className="btn btn-outline">
        Back to Home
      </Link>
    </div>
  );
};

export default PaymentSuccess;
