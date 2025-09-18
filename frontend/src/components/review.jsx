import React, { useState, useEffect } from "react";
import backgroundImage from "../assets/pageBackground.jpeg";
import headerBackground from "../assets/computerBackground.jpeg";
import Navbar from "./navbar";

const Review = ({ item, setStep }) => {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState("");

  // Fetch reviews for the specific item from the backend (MongoDB)
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/review/reviews/${item.name}`);
        const data = await response.json();
        if (response.ok) {
          setReviews(data);
        } else {
          setError("Failed to load reviews.");
        }
      } catch (error) {
        setError("Error fetching reviews.");
        console.error("Error fetching reviews:", error);
      }
    };

    fetchReviews();
  }, [item.name]);

  return (
    <>
      <div>
        <div className="" style={{ backgroundImage: `url(${backgroundImage})` }}>
          <div className="h-full">
            <Navbar setStep={setStep} />
          </div>
          <div>
            <h1
              className="mx-auto font-bold py-[50px] text-center text-white text-5xl"
              style={{ backgroundImage: `url(${headerBackground})` }}
            >
              Reviews
            </h1>
            {/* Item Being Reviewed */}
            <div className="max-w-5xl mx-auto grid grid-cols-1 gap-10 p-6">
              <div className="rounded overflow-hidden shadow-2xl justify-start flex w-full max-4x1 border-10 border-solid border-slate-100 bg-slate-50">
                <div className="w-1/3 overflow-hidden">
                  <img
                    className="w-full h-80 object-cover"
                    src={item.picture}
                    alt={item.name}
                  />
                </div>
                <div className="px-6 py-4 w-2/3 flex flex-col">
                  <h2 className="font-bold text-xl mb-2">{item.name}</h2>
                  <h2 className="text-gray-700 mb-2 text-sm">{item.year}</h2>
                  <p className="text-gray-700 text-base mt-5 mb-2">
                    {item.description}
                  </p>
                  <div className="flex justify-end mt-auto">
                    <button
                      onClick={() => {
                        setStep("leaveReview");
                      }}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 font-bold rounded-sm"
                    >
                      Leave Review
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="max-w-5xl mx-auto grid grid-cols-1 gap-10">
              {error && <p className="text-red-600 text-center">{error}</p>}
              {reviews.length > 0 ? (
                reviews.map((review, index) => (
                  <div
                    key={index}
                    className="rounded overflow-hidden shadow-xl mb-5 w-xl border-5 border-solid border-slate-100 bg-slate-50 mx-auto"
                  >
                    <div className="px-6 py-4">
                      <div className="items-center mb-2 flex justify-between">
                        <h2 className="font-bold text-xl mb-2">{review.name}</h2>
                        {/* Stars */}
                        <div className="flex items-center mb-2">
                          {[...Array(5)].map((_, i) => (
                            <span
                              key={i}
                              className={
                                i < review.stars
                                  ? "text-yellow-500"
                                  : "text-gray-300"
                              }
                            >
                              ★
                            </span>
                          ))}
                        </div>
                      </div>
                      <h2 className="text-gray-700 mb-2 text-sm">
                        {review.description}
                      </h2>
                    </div>
                  </div>
                ))
              ) : (
                <p>No reviews yet.</p>
              )}
            </div>
          </div>
          {/* Footer */}
          <footer className="text-body-secondary py-5 text-center pt-30">
            <p>© 2025 Dylan and Jackson</p>
          </footer>
        </div>
      </div>
    </>
  );
};

export default Review;
