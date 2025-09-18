const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");

const app = express();
const port = 8080;

const reviewsRoutes = require("./routes/leaveReview");
const authRoutes = require("./routes/auth");
const timelineRoutes = require("./routes/timeline");

app.use(express.json());
app.use(cors());

// MongoDB connection URI and database name
const uri = "mongodb://localhost:27017";
const dbName = "secoms3190";

const client = new MongoClient(uri);

let db, reviewsCollection, usersCollection, timelineCollection;

client.connect()
  .then(() => {
    console.log("Connected to MongoDB");
    db = client.db(dbName);

    reviewsCollection = db.collection("reviews");
    usersCollection = db.collection("accounts");
    timelineCollection = db.collection("items");

    reviewsRoutes(app, reviewsCollection); 
    authRoutes(app, usersCollection); 
    timelineRoutes(app, timelineCollection);
  })
  .catch(err => console.error("MongoDB connection error:", err));

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
