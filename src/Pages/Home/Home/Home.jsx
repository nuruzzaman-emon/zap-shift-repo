import React from "react";
import Banner from "../Banner/Banner";
import HowItWorks from "../HowItWorks/HowItWorks";
import Services from "../Services/Services";
import Slider from "../Slider/Slider";
import OnlineServices from "../OnlineServices/OnlineServices";
import Reviews from "../Reviews/Reviews";
import Marchant from "../Marchant/Marchant";
import FAQ from "../FAQ/FAQ";

const reviewsPromise = fetch("/reviews.json").then((res) => res.json());
const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <HowItWorks></HowItWorks>
      <Services></Services>
      <Slider></Slider>
      <OnlineServices></OnlineServices>
      <Marchant></Marchant>
      <Reviews reviewsPromise={reviewsPromise}></Reviews>
      <FAQ></FAQ>
    </div>
  );
};

export default Home;
