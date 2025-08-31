require('dotenv').config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");
const apiRouter = require("./trending-token-tracker-backend/routes/api");

const app = express();
const PORT = process.env.PORT || 3000;
const API_URL = process.env.API_URL || "https://api.coindcx.com/exchange/v1/markets_details";

app.use(cors());
app.use(express.json());

// Use API routes
app.use("/", apiRouter);

// ✅ Root Route (API Docs style)
app.get("/", (req, res) => {
  res.json({
    message: "🚀 Welcome to the Crypto API",
    endpoints: {
      "GET /markets": "Fetch market data",
      "GET /trending-tokens": "Fetch top trending tokens",
      "POST /buy": {
        description: "Simulated buy endpoint",
        body_example: {
          token: "BTCUSDT",
          amount: 2
        }
      },
      "POST /swap": {
        description: "Simulated swap endpoint",
        body_example: {
          from_token: "ETHINR",
          to_token: "BTCINR",
          amount: 1
        }
      },
      "GET /health": "Check server health"
    }
  });
});

// ✅ Health Check Route
app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
