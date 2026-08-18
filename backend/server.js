require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

// Database connection initialize karein
connectDB(process.env.MONGO_URI)
  .then(() => {
    // Sirf local development mein listen karega
    if (process.env.NODE_ENV !== "production") {
      app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
      });
    }
  })
  .catch((err) => {
    console.error("❌ Failed to connect to MongoDB:", err.message);
  });

// Vercel serverless functions ke liye export zaroori hai
module.exports = app;