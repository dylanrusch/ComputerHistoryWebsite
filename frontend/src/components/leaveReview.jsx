import React, { useState, useEffect } from "react";
import backgroundImage from "../assets/pageBackground.jpeg";

const LeaveReview = ({ item, setStep }) => {
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const email = user ? user.email : "";
  const username = user ? user.username : "";

  const [stars, setStars] = useState(0);
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [reviews, setReviews] = useState([]);

  // Fetch existing reviews for the item
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/review/reviews/${item.name}`);
        const data = await response.json();
        setReviews(data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };

    fetchReviews();
  }, [item.id, item.name]);

  // Handle review submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!description || stars < 1 || stars > 5) {
      setError("Please complete all fields and choose a valid rating.");
      setSuccess("");
      return;
    }

    try {
      const newReview = {
        itemId: item.id,
        itemName: item.name,
        name: username,
        stars,
        description,
        userEmail: email,
      };

      const response = await fetch("http://localhost:8080/api/review/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newReview),
      });

      const result = await response.json();

      if (response.ok) {
        setSuccess("Review submitted successfully!");
        setError("");
        setReviews((prevReviews) => [result, ...prevReviews]);

        // Reset form
        setStars(0);
        setDescription("");

        // Navigate after success
        setStep("review");
      } else {
        setError("Error submitting review.");
        setSuccess("");
      }

    } catch (error) {
      console.error("Error submitting review:", error);
      setError("Error submitting review.");
      setSuccess("");
    }
  };

  return (
    <div style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">Leave a Review</h2>

        <div className="flex items-center mb-6">
          <img
            src={item.picture}
            alt={item.name}
            className="h-24 w-24 object-cover rounded mr-4"
          />
          <div>
            <h3 className="text-lg font-semibold">{item.name}</h3>
            <p className="text-sm text-gray-600">{item.year}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium mb-1">Rating (1–5 Stars)</label>
            <select
              className="w-full border border-gray-300 rounded px-3 py-2"
              value={stars}
              onChange={(e) => setStars(Number(e.target.value))}
              required
            >
              <option value={0}>Select a rating</option>
              {[1, 2, 3, 4, 5].map((star) => (
                <option key={star} value={star}>
                  {star} Star{star > 1 && "s"}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-medium mb-1">Your Review</label>
            <textarea
              className="w-full border border-gray-300 rounded px-3 py-2 h-24"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-red-600 text-sm">{error}</p>}
          {success && <p className="text-green-600 text-sm">{success}</p>}

          <div className="flex justify-between mt-4">
            <button
              type="button"
              onClick={() => setStep("review")}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LeaveReview;
