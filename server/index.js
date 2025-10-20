// This file must be at the root: /backend/index.js

// 1. Load Environment Variables
import 'dotenv/config';

// 2. Import the main application
import app from './src/app.js';

// 3. Start the server
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});