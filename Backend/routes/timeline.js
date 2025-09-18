const { ObjectId } = require("mongodb");

module.exports = (app, timelineCollection) => {
  // Get all timeline items
  app.get("/api/timeline/:type", async (req, res) => {
    try {
      const { type } = req.params;

      // Sort by year
      const items = await timelineCollection.find({ type }).sort({ year: 1 }).toArray();
      res.status(200).json(items);
    } catch (error) {
      console.error("Error fetching timeline items:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get specific timeline item
  app.get("/api/timeline/item/:localId", async (req, res) => {
    try {
      const localId = Number(req.params.localId);
      const item = await timelineCollection.findOne({ localId });
      if (!item) {
        return res.status(404).json({ error: "Timeline item not found"});
      }
      res.status(200).json(item);
    } catch (error) {
      console.error("Error fetching timeline item:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Create a new item on the timeline
  app.post("/api/timeline", async (req, res) => {
    try {
      const { name, description, year, picture, type, localId } = req.body;
      const newItem = { name, description, year, picture, type, localId };
      const result = await timelineCollection.insertOne(newItem);
      res.status(201).json({ message: "Item added successfully" });
    } catch (error) {
      console.error("Error adding new timeline item:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Update specific timeline item
  app.put("/api/timeline/item/:localId", async (req, res) => {
    try {
        const localId = Number(req.params.localId);
      const { name, description, year, picture, type } = req.body;

      const result = await timelineCollection.updateOne(
        { localId },
        { $set: { name, description, year, picture, type } }
      );

      if (result.matchedCount === 0) {
        return res.status(404).json({ error: "Item not found" });
      }

      res.status(200).json( {message: "Timeline item updated successfully" });
    } catch (error) {
      console.error("Error updating timeline item:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Delete a specific timeline item
  app.delete("/api/timeline/item/:localId", async (req, res) => {
    try {
        const localId = Number(req.params.localId);
      const result = await timelineCollection.deleteOne({ localId });

      if (result.deletedCount === 0) {
        return res.status(404).json({ error: "Item not found" });
      }

      res.status(200).json( {message: "Timeline item deleted successfully" });
    } catch (error) {
      console.error("Error deleting timeline item:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });
};
