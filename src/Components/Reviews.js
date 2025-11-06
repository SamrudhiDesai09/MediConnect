import React, { useState } from "react";
import "../Styles/Reviews.css";

const customerReviews = [
  {
    name: "Ankit Sharma",
    location: "Delhi, India",
    message: "The online consultation was seamless and helped me get a quick diagnosis. The doctor was very knowledgeable and attentive.",
  },
  {
    name: "Priya Patel",
    location: "Ahmedabad, India",
    message: "I was able to discuss my health concerns without having to visit the clinic. The service was efficient, and the doctor was very understanding.",
  },
  {
    name: "Ravi Kumar",
    location: "Bangalore, India",
    message:  "Great experience! I could consult with a specialist even though it was a Sunday. The video call feature was very convenient.",
  },
  {
    name: "Megha Singh",
    location: "Mumbai, India",
    message: "I loved the way the doctor listened to my problems patiently. This service saved me a lot of time and hassle. Highly recommended!",
  },
  {
    name: "Sanjay Deshmukh",
    location: "Pune, India",
    message: "This was my first time using an online consultation platform, and it exceeded my expectations. The doctor provided a clear plan for my treatment.",
  },
];

function Reviews() {
  let rMessage, rName, rLocation;
  const reviewsLength = customerReviews.length - 1;
  const [review, setReview] = useState(0);

  // back to previous review
  const backBtnClick = () => {
    setReview(review <= 0 ? reviewsLength : review - 1);
    handleReviewsUpdation();
  };

  // go to newer review
  const frontBtnClick = () => {
    setReview(review >= reviewsLength ? 0 : review + 1);
    handleReviewsUpdation();
  };

  // update reviews
  const handleReviewsUpdation = () => {
    const reviewMessage = customerReviews[review];
    rName = reviewMessage.name;
    rLocation = reviewMessage.location;
    rMessage = reviewMessage.message;
  };

  // list review on visit
  handleReviewsUpdation();

  return (
    <div className="review-section" id="reviews">
      <div className="rw-text-content">
        <p className="rw-text-title">
          More over <span className="rw-text-num">1500+ Customers</span>
        </p>

        <p className="rw-text-desc">Don't believe us, Check clients' words</p>

        <p className="rw-text-format">
          <span className="rw-text-quote1">''</span>
          <span className="rw-review">{rMessage}</span>
          <span className="rw-text-quote2">''</span>
        </p>

        <div className="rw-authors">
          <div className="rw-names">
            <p className="rw-reviewer-name">{rName}</p>
            <p className="rw-reviewer-place">{rLocation}</p>
          </div>

          <div className="rw-btns">
            <button
              className="rw-next-btn"
              type="button"
              onClick={backBtnClick}
            >
              ←
            </button>
            <button
              className="rw-next-btn"
              type="button"
              onClick={frontBtnClick}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reviews;
