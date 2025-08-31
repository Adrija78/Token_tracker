require('dotenv').config();
const express = require("express");
const cors = require("cors");
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ✅ Root Route (API Docs style)
app.get("/", (req, res) => {
  res.json({
    message: "🚀 Welcome to the Crypto API",
    endpoints: {
      "GET /api/currency-pairs": "Fetch top 3 trending pairs by 24h volume",
      "GET /api/currency-pairs?symbol=BTCUSDT": "Fetch details of a specific currency pair (replace BTCUSDT)",
      "POST /api/buy": {
        description: "Simulated buy endpoint",
        bodyExample: {
          token: "BTCUSDT",
          amount: 2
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

// Use API routes
app.use('/api', apiRoutes);

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
