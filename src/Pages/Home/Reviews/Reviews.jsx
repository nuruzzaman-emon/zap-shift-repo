import React, { use } from "react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ReviewsCard from "./ReviewsCard";
import customerImg from "../../../assets/customer-top.png";

const Reviews = ({ reviewsPromise }) => {
  const reviews = use(reviewsPromise);
  //   console.log(reviews);
  return (
    <div className="my-16">
      <div className="  justify-center ">
        <img className="mx-auto" src={customerImg} alt="" />
        <h2 className="text-4xl text-accent font-bold text-center my-6">
          What our customers are sayings
        </h2>
        <p className=" text-accent font-medium mb-20">
          Posture Pro has transformed the way our customers feel every day. By
          improving posture and strengthening key muscles, it helps reduce back
          and neck pain while boosting overall mobility and confidence. Easy to
          use and highly effective, it fits seamlessly into daily routines,
          whether at work, at home, or during exercise. Users praise its
          comfort, simplicity, and visible results, noting how it enhances
          energy, flexibility, and well-being. Join the community of satisfied
          customers who are experiencing better alignment, less discomfort, and
          a healthier lifestyle with Posture Pro.
        </p>
      </div>
      <div>
        <h3 className="text-3xl font-bold text-accent mb-8">Reviews</h3>
        <Swiper
          loop={true}
          spaceBetween={30}
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={3}
          autoplay={{
            delay: 1000,
            disableOnInteraction: false,
          }}
          coverflowEffect={{
            rotate: 30,
            stretch: "50%",
            depth: 200,
            modifier: 1,
            scale: 0.75,
            slideShadows: true,
          }}
          pagination={true}
          modules={[EffectCoverflow, Pagination, Autoplay]}
          className="mySwiper"
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id}>
              <ReviewsCard review={review}></ReviewsCard>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Reviews;
