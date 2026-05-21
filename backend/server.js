const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Import product routes
const productRoutes = require("./routes/productRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Atlas Connection
mongoose.connect(
  "mongodb://upasanarajesh25_db_user:upa252007@ac-xbghs0s-shard-00-00.ctvznt9.mongodb.net:27017,ac-xbghs0s-shard-00-01.ctvznt9.mongodb.net:27017,ac-xbghs0s-shard-00-02.ctvznt9.mongodb.net:27017/?ssl=true&replicaSet=atlas-xmdpvt-shard-0&authSource=admin&appName=Cluster0"
)
.then(() => console.log("MongoDB Atlas Connected"))
.catch((err) => console.log("MongoDB Error:", err));

// Routes
app.use("/api/products", productRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("E-Commerce Backend Running 🚀");
});

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});