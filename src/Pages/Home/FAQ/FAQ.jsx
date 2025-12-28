import React from "react";

const FAQ = () => {
  return (
    <div className="mb-12">
      <h2 className="text-4xl font-bold text-accent">
        Frequently Asked Question (FAQ)
      </h2>
      <p className="font-medium text-gray-400 my-6">
        Enhance posture, mobility, and well-being effortlessly with Posture Pro.
        Achieve proper alignment, reduce <br />
        pain, and strengthen your body with ease!
      </p>
      <div className="text-left space-y-5 ">
        <div
          tabIndex={0}
          className="collapse collapse-arrow bg-white shadow-xl border-base-300 border hover:bg-[#E6F2F3]"
        >
          <div className="collapse-title font-semibold">
            How does this posture corrector work?
          </div>
          <div className="collapse-content text-sm">
            A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day. Here’s how it typically functions: A posture corrector works by providing support and gentle alignment to your shoulders.
          </div>
        </div>
        <div
          tabIndex={0}
          className="collapse collapse-arrow bg-white shadow-xl border-base-300 border hover:bg-[#E6F2F3]"
        >
          <div className="collapse-title font-semibold">
            Is it suitable for all ages and body types?
          </div>
          <div className="collapse-content text-sm">
            Yes, it’s generally suitable for most ages and body types. Posture correctors are designed with adjustable straps so they can fit a wide range of body shapes. They gently support the shoulders and back without restricting movement. However, children, seniors with medical conditions, or anyone with chronic back issues should consult a doctor before using one to ensure proper fit and safety.
          </div>
        </div>
        <div
          tabIndex={0}
          className="collapse collapse-arrow bg-white shadow-xl border-base-300 border hover:bg-[#E6F2F3]"
        >
          <div className="collapse-title font-semibold">
            Does it really help with back pain and posture improvement?
          </div>
          <div className="collapse-content text-sm">
            Yes, it can help improve posture and reduce back pain when used correctly. A posture corrector trains your muscles to stay in proper alignment, which reduces strain on your back and shoulders. It doesn’t “fix” posture on its own, but when combined with daily use, stretching, and good sitting habits, it can noticeably improve posture and relieve discomfort over time.
          </div>
        </div>
        <div
          tabIndex={0}
          className="collapse collapse-arrow bg-white shadow-xl border-base-300 border hover:bg-[#E6F2F3]"
        >
          <div className="collapse-title font-semibold">
            How will I be notified when the product is back in stock?
          </div>
          <div className="collapse-content text-sm">
            You will be notified via the method you provided when signing up—usually by email or SMS—once the product is back in stock. Make sure your contact details are up-to-date to receive timely notifications.
          </div>
        </div>
        <div
          tabIndex={0}
          className="collapse collapse-arrow bg-white shadow-xl border-base-300 border hover:bg-[#E6F2F3]"
        >
          <div className="collapse-title font-semibold">
            Does it have smart features like vibration alerts?
          </div>
          <div className="collapse-content text-sm">
            Some posture correctors include smart features, but it depends on the model. Advanced versions come with vibration alerts that gently remind you to straighten up when you slouch. Traditional posture correctors don’t have electronics—they simply provide physical support. If you prefer smart reminders and posture tracking, you can choose a model with built-in sensors and vibration feedback.
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
