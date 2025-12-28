import React from "react";

const ReviewsCard = ({ review }) => {
  const { userName, user_photoURL, review: testimonial } = review;
  // console.log(review);
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg max-w-sm">
      {/* Quote Icon */}
      <div className="text-4xl text-left text-teal-600 mb-4">“</div>

      {/* Review Text */}
      <p className="text-gray-700 mb-6">{testimonial}</p>

      {/* Reviewer Info */}
      <div className="flex items-center gap-4">
        {/* Circle / Avatar */}
        <div className="w-10 h-10 rounded-full bg-teal-900">
          <img src={user_photoURL} alt="" />
        </div>

        {/* Name & Title */}
        <div>
          <h4 className="font-semibold text-gray-900">{userName}</h4>
          <p className="text-gray-500 text-sm">Senior Product Designer</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewsCard;
