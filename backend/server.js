import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";

// Load environment variables
dotenv.config();

// Import routes
import authRoutes from "./routes/auth.js";
import aiRoutes from "./routes/ai.js";
import plannerRoutes from "./routes/planner.js";
import flashcardRoutes from "./routes/flashcards.js";
import mockTestRoutes from "./routes/mockTests.js";
import progressRoutes from "./routes/progress.js";

// Initialize Express app
const app = express();

// Connect to database
connectDB();

// Middleware
app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL || "http://localhost:3000",
      "http://localhost:3000",
      "http://localhost:3001",
      "http://localhost:3002",
    ],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "StudySync AI API is running",
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/planner", plannerRoutes);
app.use("/api/flashcards", flashcardRoutes);
app.use("/api/mock-tests", mockTestRoutes);
app.use("/api/progress", progressRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════╗
║                                              ║
║    🚀 StudySync AI Backend Server           ║
║                                              ║
║    ✅ Server running on port ${PORT}           ║
║    ✅ Environment: ${process.env.NODE_ENV || "development"}              ║
║    ✅ API: http://localhost:${PORT}/api          ║
║                                              ║
╚══════════════════════════════════════════════╝
  `);
});

export default app;
