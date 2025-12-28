import React from "react";
import { Link } from "react-router";
import errAnimation from "../../assets/404 error GLiTch 2.json";
import Lottie from "lottie-react";

const ErrorPage = () => {
  return (
    <div className="max-w-lg mx-auto h-[500px] relative mt-12">
      <h2 className="text-4xl font-bold text-red-500 my-4">Page Not Founds</h2>
      <div className=" bg-red-500 p-10">
        <Lottie animationData={errAnimation} loop={true} />
      </div>
      <Link to="/" className="btn btn-primary absolute bottom-0 text-accent">
        Go Home
      </Link>
    </div>
  );
};

export default ErrorPage;
