const { ObjectId } = require("mongodb");

module.exports = (app, reviewsCollection) => {
  // Get all reviews for a specific item
app.get("/api/review/reviews/:itemName", async (req, res) => {
    try {
      const itemName = req.params.itemName;
      const reviews = await reviewsCollection.find({ itemName }).toArray();
      res.status(200).json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  
  // Get all reviews by a specific user
app.get("/api/review/reviews/user/:username", async (req, res) => {
    try {
      const username = req.params.username;
      const reviews = await reviewsCollection.find({ name: username }).toArray();
      res.status(200).json(reviews);
    } catch (error) {
      console.error("Error fetching user reviews:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  

  // Get all reviews
  app.get("/api/review/reviews", async (req, res) => {
    try {
      const reviews = await reviewsCollection.find().toArray();
      res.status(200).json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
//make a new review
  app.post("/api/review/reviews", async (req, res) => {
    try {
      const { itemId, itemName, name, stars, description, user } = req.body;
      const newReview = { itemId, itemName, name, stars, description, createdAt: new Date(), user };
      const result = await reviewsCollection.insertOne(newReview);
      res.status(201).json({ message: "Review submitted successfully!" });
    } catch (error) {
      console.error("Error adding review:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
  

  // Update a review
  app.put("/api/review/reviews/:reviewId", async (req, res) => {
    try {
      const { reviewId } = req.params;
      const {stars, description } = req.body;

      const result = await reviewsCollection.updateOne(
        { _id: new ObjectId(reviewId) },
        { $set: {stars, description } }
      );

      if (result.matchedCount === 0) {
        return res.status(404).json({ error: "Review not found" });
      }

      res.status(200).json(result);
    } catch (error) {
      console.error("Error updating review:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Delete a review
  app.delete("/api/review/reviews/:reviewId", async (req, res) => {
    try {
      const { reviewId } = req.params;
      const result = await reviewsCollection.deleteOne({ _id: new ObjectId(reviewId) });

      if (result.deletedCount === 0) {
        return res.status(404).json({ error: "Review not found" });
      }

      res.status(200).json(result);
    } catch (error) {
      console.error("Error deleting review:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
};
