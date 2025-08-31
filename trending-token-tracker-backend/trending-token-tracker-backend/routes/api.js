const express = require('express');
const axios = require('axios');
const router = express.Router();

const API_URL = process.env.API_URL || "https://api.coindcx.com/exchange/v1/markets_details";

// GET /markets - fetch all market data
router.get('/markets', async (req, res) => {
  try {
    const { data } = await axios.get(API_URL);
    if (!Array.isArray(data)) {
      return res.status(502).json({ error: "Invalid response from external API." });
    }
    res.json(data);
  } catch (error) {
    console.error("Error fetching markets:", error.message);
    if (error.response) {
      res.status(error.response.status).json({ error: `Error from external API: ${error.response.statusText}` });
    } else if (error.request) {
      res.status(503).json({ error: "Service unavailable: No response from the external API." });
    } else {
      res.status(500).json({ error: "Internal server error." });
    }
  }
});

// GET /trending-tokens - fetch top 3 trending tokens by volume
router.get('/trending-tokens', async (req, res) => {
  try {
    const { data } = await axios.get(API_URL);
    if (!Array.isArray(data)) {
      return res.status(502).json({ error: "Invalid response from external API." });
    }
    const sortedByVolume = data
      .filter(pair => pair.volume != null)
      .sort((a, b) => b.volume - a.volume);
    const topTrending = sortedByVolume.slice(0, 3);
    res.json(topTrending);
  } catch (error) {
    console.error("Error fetching trending tokens:", error.message);
    if (error.response) {
      res.status(error.response.status).json({ error: `Error from external API: ${error.response.statusText}` });
    } else if (error.request) {
      res.status(503).json({ error: "Service unavailable: No response from the external API." });
    } else {
      res.status(500).json({ error: "Internal server error." });
    }
  }
});

// POST /buy - simulate buy endpoint
router.post('/buy', (req, res) => {
  const { token, amount } = req.body;
  if (!token || amount == null) {
    return res.status(400).json({ success: false, message: "Missing 'token' or 'amount' in request body." });
  }
  if (typeof token !== 'string' || token.trim() === '') {
    return res.status(400).json({ success: false, message: "Invalid 'token' format." });
  }
  const numericAmount = Number(amount);
  if (isNaN(numericAmount) || numericAmount <= 0) {
    return res.status(400).json({ success: false, message: "Invalid 'amount'. It must be a positive number." });
  }
  res.status(201).json({ success: true, message: `✅ You bought ${numericAmount} of ${token} (simulated).` });
});

// POST /swap - simulate swap endpoint
router.post('/swap', (req, res) => {
  const { from_token, to_token, amount } = req.body;
  if (!from_token || !to_token || amount == null) {
    return res.status(400).json({ success: false, message: "Missing 'from_token', 'to_token' or 'amount' in request body." });
  }
  if (typeof from_token !== 'string' || from_token.trim() === '' || typeof to_token !== 'string' || to_token.trim() === '') {
    return res.status(400).json({ success: false, message: "Invalid token format." });
  }
  const numericAmount = Number(amount);
  if (isNaN(numericAmount) || numericAmount <= 0) {
    return res.status(400).json({ success: false, message: "Invalid 'amount'. It must be a positive number." });
  }
  res.status(201).json({ success: true, message: `✅ You swapped ${numericAmount} from ${from_token} to ${to_token} (simulated).` });
});

module.exports = router;
