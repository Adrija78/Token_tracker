# Testing Guide for Crypto Token Marketplace Frontend

## Prerequisites
1. Ensure your backend server is running: `cd trending-token-tracker-backend && npm start`
2. Open `index.html` in your web browser

## Testing Steps

### 1. Test Trending Tokens Display
- **What to expect**: The page should load and show "Loading trending tokens..."
- **Success**: After a few seconds, you should see 3 token cards with:
  - Token names (e.g., BTCUSDT, ETHUSDT, etc.)
  - Current prices
  - 24h volume
  - Price change percentage (green for positive, red for negative)
  - High/low prices

### 2. Test Token Search Functionality
- **Step 1**: In the search box, type a token symbol (e.g., `BTCUSDT`)
- **Step 2**: Click the "Search" button or press Enter
- **What to expect**: 
  - Should show "Searching..." briefly
  - Should display the token details in a card format
  - Should show all available information about that token

### 3. Test Buy Tokens Simulation
- **Step 1**: In the "Token Symbol" field, enter a valid token symbol (e.g., `BTCUSDT`)
- **Step 2**: In the "Amount" field, enter a positive number (e.g., `2`)
- **Step 3**: Click the "Buy Now" button
- **What to expect**:
  - Should show "Processing purchase..."
  - Should display a success message: "✅ You bought 2 of BTCUSDT (simulated)."
  - The form fields should clear automatically

### 4. Test Error Handling
- **Test 1**: Try searching with empty search field
  - Should show error: "Please enter a token symbol"
- **Test 2**: Try buying with empty fields
  - Should show error: "Please fill in all fields"
- **Test 3**: Try buying with amount = 0 or negative
  - Should show error: "Amount must be greater than 0"
- **Test 4**: Try searching for non-existent token
  - Should show error: "Token not found"

### 5. Test Real-time Updates
- **What to check**: The trending tokens section should automatically refresh every 30 seconds
- **Visual indicator**: The "LIVE" badge pulses to indicate active updates

### 6. Test Responsive Design
- **Test on mobile**: Resize your browser window or open on mobile device
- **What to expect**: The layout should adjust properly for different screen sizes

## Expected Backend Responses

The frontend expects the backend to provide data in this format:
```json
{
  "currency_pairs": [
    {
      "coindcx_name": "BTCUSDT",
      "last_price": 50000.00,
      "volume": 1000000,
      "change_24h": 2.5,
      "high": 51000.00,
      "low": 49500.00,
      "base_currency_short_name": "BTC",
      "target_currency_short_name": "USDT"
    }
  ]
}
```

## Troubleshooting

If something doesn't work:
1. **Check browser console** (F12 → Console tab) for error messages
2. **Verify backend is running** on http://localhost:3000
3. **Check network requests** in browser dev tools to see API calls
4. **Ensure CORS is enabled** on your backend (it should be based on server.js)

## Common Issues

1. **"Failed to load trending tokens"**: Backend server not running
2. **CORS errors**: Backend CORS configuration issue
3. **No data displayed**: Backend API might return empty array
4. **Search not working**: Check if the token symbol exists in the backend data

The frontend is designed to handle all these scenarios gracefully with appropriate error messages.
