require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { PeerServer } = require("peer");
const connectDB = require("./config/db");
const { generalLimiter } = require("./middleware/rateLimiter");

// Import routes
const authRoutes = require("./routes/auth");
const usersRoutes = require("./routes/users");
const filesRoutes = require("./routes/files");

const app = express();
const PORT = process.env.PORT || 3000;
const PEER_PORT = process.env.PEER_PORT || 9000;

// Connect to MongoDB
connectDB();

// Middleware
const corsOrigin =
  process.env.FRONTEND_URL === "*"
    ? "*"
    : process.env.FRONTEND_URL || "http://localhost:5173";
app.use(
  cors({
    origin: corsOrigin,
    credentials: corsOrigin !== "*",
  })
);
app.use(express.json());

// Apply general rate limiting to all routes
app.use(generalLimiter);

// Routes
app.use("/auth", authRoutes);
app.use("/users", usersRoutes);
app.use("/files", filesRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Zero-Trust Backend Running" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

// Start Express server
app.listen(PORT, () => {
  console.log(`🚀 Express API Server running on port ${PORT}`);
});

// Start PeerJS signaling server
const peerServer = PeerServer({
  port: PEER_PORT,
  host: "0.0.0.0",
  path: "/",
  allow_discovery: false,
  concurrent_limit: 5000,
  alive_timeout: 90000,
  expire_timeout: 5000,
  corsOptions: {
    origin: true,
  },
});

peerServer.on("connection", (client) => {
  console.log(`✅ Peer connected: ${client.getId()}`);
});

peerServer.on("disconnect", (client) => {
  console.log(`❌ Peer disconnected: ${client.getId()}`);
});

console.log(`🚀 PeerJS Signaling Server running on port ${PEER_PORT}`);
