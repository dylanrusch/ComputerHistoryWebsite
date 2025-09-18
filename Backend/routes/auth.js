const { ObjectId } = require("mongodb");

module.exports = (app, usersCollection) => {
  // Register (Sign Up)
  app.post("/api/auth/signup", async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    try {
      const existingUser = await usersCollection.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: "User already exists." });
      }

      const newUser = { username, email, password };

      await usersCollection.insertOne(newUser);

      res.status(201).json({ message: "User registered successfully!" });
    } catch (err) {
      console.error("Signup error:", err);
      res.status(500).json({ message: "Server error" });
    }
  });

  // Login (Sign In)
  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
  
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }
  
    try {
      const user = await usersCollection.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: "Invalid email or password." });
      }
  
      // Check if the password matches
      if (password !== user.password) {
        return res.status(400).json({ message: "Invalid email or password." });
      }
  
      // Send the user data (username and email) along with the success message
      res.status(200).json({
        message: "Login successful",
        user: {
          username: user.username,
          email: user.email,
        },
      });
    } catch (err) {
      console.error("Login error:", err);
      res.status(500).json({ message: "Server error" });
    }
  });
  

  app.get("/api/auth/user/:email", async (req, res) => {
    const { email } = req.params;

    const user = await usersCollection.findOne(
      { email },
    );

    if (!user)
      return res.status(404).json({ message: "User not found" });

    res.json(user);
  });

  app.delete("/api/auth/delete/:email", async (req, res) => {
    const { password } = req.body;
    const { email } = req.params;

    try {
        const user = await usersCollection.findOne(
            { email },
          );

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      if (password != user.password) {
        return res.status(400).json({ message: "Incorrect password" });
      }

      // Delete the account
      await usersCollection.deleteOne({email: email});
      res.status(200).json({ message: "Account deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });
};