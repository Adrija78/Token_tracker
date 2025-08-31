# Crypto Token Marketplace Frontend

A user-friendly, responsive frontend for the Crypto Token Marketplace that provides real-time insights and seamless token trading experience.

## Features

- **🔥 Trending Tokens**: Display top 3 trending cryptocurrency pairs by 24h volume
- **🔍 Token Search**: Search for specific cryptocurrency pairs by symbol
- **💸 Buy Simulation**: Simulate token purchases with form validation
- **📊 Real-time Data**: Auto-refreshes every 30 seconds for live market data
- **📱 Responsive Design**: Works perfectly on desktop and mobile devices
- **🎨 Modern UI**: Clean, professional design with smooth animations

## Backend Integration

This frontend works with the existing backend API endpoints:

- `GET /currency-pairs` - Fetch trending tokens
- `GET /currency-pairs?symbol=XXX` - Search specific token
- `POST /buy` - Simulate token purchase

## Setup Instructions

1. **Start the Backend Server**:
   ```bash
   cd trending-token-tracker-backend
   npm start
   ```
   The backend should run on `http://localhost:3000`

2. **Open the Frontend**:
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve .
     ```
     Then visit `http://localhost:8000`

3. **Verify Connection**:
   - The frontend will automatically connect to the backend
   - Check browser console for any connection errors

## Usage

1. **View Trending Tokens**: The main dashboard shows the top 3 trending tokens automatically
2. **Search Tokens**: Enter a token symbol (e.g., BTCUSDT) in the search field and click Search
3. **Buy Tokens**: Fill in the token symbol and amount, then click "Buy Now"
4. **Real-time Updates**: Data refreshes every 30 seconds automatically

## Error Handling

The frontend includes comprehensive error handling for:
- Backend connection issues
- Invalid token symbols
- Form validation errors
- Network timeouts

## Browser Support

Works on all modern browsers including:
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## File Structure

```
trending-token-tracker-backend/
├── index.html          # Main frontend file
├── README.md          # This documentation
└── trending-token-tracker-backend/
    ├── server.js      # Backend server
    ├── package.json   # Backend dependencies
    └── ...           # Other backend files
```

## Customization

You can easily customize:
- Colors and styling in the CSS section
- API endpoint URL in the JavaScript
- Refresh interval timing
- UI components and layout

## Troubleshooting

If you encounter issues:
1. Ensure the backend server is running on port 3000
2. Check browser console for error messages
3. Verify CORS is enabled on the backend
4. Ensure you're not blocking mixed content (HTTP/HTTPS)

## License

This project is open source and available under the MIT License.
