import React, { useEffect, useState } from "react";
import axios from "axios";
import backgroundImage from "../assets/pageBackground.jpeg";
import headerBackground from "../assets/computerBackground.jpeg";
import Navbar from "./navbar";

const Account = ({ setStep }) => {
  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [password, setPassword] = useState("");
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [error, setError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(null); // Track review being edited
  const [updatedReview, setUpdatedReview] = useState({
    stars: 1,
    description: "",
  });

  useEffect(() => {
    const fetchUserData = async () => {
      const email = localStorage.getItem("userEmail");

      if (!email) return;

      try {
        const response = await axios.get(`http://localhost:8080/api/auth/user/${email}`);
        setUser(response.data);

        // Fetch user reviews after getting user data
        const reviewsResponse = await axios.get(`http://localhost:8080/api/review/reviews/user/${response.data.username}`);
        setReviews(reviewsResponse.data);
      } catch (err) {
        console.error("Failed to fetch user data:", err);
      }
    };

    fetchUserData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    setStep("login");
  };

  const handleDeleteAccount = () => {
    setShowPasswordInput(true);
  };

  const handleDeleteConfirm = async () => {
    const email = localStorage.getItem("userEmail");
    if (!email) return;

    setIsDeleting(true);
    try {
      const response = await axios.delete(`http://localhost:8080/api/auth/delete/${email}`, {
        data: { password },
      });

      if (response.status === 200) {
        localStorage.removeItem("userEmail");
        localStorage.removeItem("token");
        setStep("login");
      }
    } catch (err) {
      setError("Failed to delete account. Incorrect password or server issue.");
      console.error("Error deleting account:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await axios.delete(`http://localhost:8080/api/review/reviews/${reviewId}`);
      // Update local state after deletion
      setReviews((prevReviews) => prevReviews.filter((r) => r._id !== reviewId));
    } catch (err) {
      console.error("Failed to delete review:", err);
    }
  };

  const handleEditReview = (review) => {
    setIsEditing(review._id);
    setUpdatedReview({
      stars: review.stars,
      description: review.description,
    });
  };

  const handleUpdateReview = async (reviewId) => {
    try {
      const response = await axios.put(`http://localhost:8080/api/review/reviews/${reviewId}`, updatedReview);
      if (response.status === 200) {
        // Update the review in the local state
        setReviews((prevReviews) =>
          prevReviews.map((r) =>
            r._id === reviewId ? { ...r, ...updatedReview } : r
          )
        );
        setIsEditing(null); // Stop editing mode
      }
    } catch (err) {
      console.error("Failed to update review:", err);
    }
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="h-full" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="h-full">
        <Navbar setStep={setStep} />
        <h1
          className="mx-auto font-bold py-[50px] text-center text-white text-5xl"
          style={{ backgroundImage: `url(${headerBackground})` }}
        >
          Account
        </h1>
        <div className="container mx-auto text-center mt-12">
          <p className="lead bg-white p-6 mx-auto mb-10 max-w-xl rounded shadow">
            <strong>Account Information:</strong>
            <br />
            <span><strong>Username:</strong> {user.username}</span>
            <br />
            <span><strong>Email:</strong> {user.email}</span>
          </p>

          {/* User Reviews Section */}
          <div className="mb-10">
            <h3 className="text-2xl font-semibold mb-4">Your Reviews</h3>
            {reviews.length === 0 ? (
              <p>You haven't submitted any reviews yet.</p>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div
                    key={review._id}
                    className="bg-white p-4 rounded shadow flex justify-between items-center"
                  >
                    <div className="text-left">
                      <p><strong>Item:</strong> {review.itemName}</p>
                      <p><strong>Rating:</strong> {review.stars} ⭐</p>
                      <p><strong>Description:</strong> {review.description}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleDeleteReview(review._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => handleEditReview(review)}
                        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Edit Review Form */}
          {isEditing && (
            <div className="bg-white p-6 mt-6 rounded shadow">
              <h4 className="text-xl font-semibold mb-4">Edit Review</h4>
              <p><strong>Item Name:</strong> {reviews.find(r => r._id === isEditing)?.itemName}</p>
              <input
                type="number"
                value={updatedReview.stars}
                onChange={(e) => setUpdatedReview({ ...updatedReview, stars: e.target.value })}
                className="p-2 border mb-4 w-full"
                placeholder="Rating (1-5)"
                min="1"
                max="5"
              />
              <textarea
                value={updatedReview.description}
                onChange={(e) => setUpdatedReview({ ...updatedReview, description: e.target.value })}
                className="p-2 border mb-4 w-full"
                placeholder="Description"
              />
              <button
                onClick={() => handleUpdateReview(isEditing)}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                Save Changes
              </button>
              <button
                onClick={() => setIsEditing(null)}
                className="ml-4 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          )}

          {/* Delete Account Button */}
          <button
            onClick={handleDeleteAccount}
            className="mt-4 bg-red-600 text-white p-2 rounded"
          >
            Delete Account
          </button>

          {/* Password Confirmation */}
          {showPasswordInput && (
            <div className="mt-4">
              <input
                type="password"
                placeholder="Enter your password to confirm"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="p-2 border rounded"
              />
              <button
                onClick={handleDeleteConfirm}
                disabled={isDeleting}
                className="mt-2 bg-red-600 text-white p-2 rounded"
              >
                {isDeleting ? "Deleting..." : "Confirm Delete"}
              </button>
              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
            </div>
          )}

          <button
            onClick={handleLogout}
            className="mt-4 bg-red-600 text-white p-2 rounded"
          >
            Log Out
          </button>
        </div>
      </div>

      <footer className="text-body-secondary py-5 text-center">
        <p>© 2025 Dylan and Jackson</p>
      </footer>
    </div>
  );
};

export default Account;
