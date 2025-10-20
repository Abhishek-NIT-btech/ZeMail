// at /backend/src/app.js

import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import { checkElasticConnection } from './config/elastic.js';
import { initImapSync } from './services/imap.service.js';
import apiRoutes from './api/index.js';

// --- Database & Service Connections ---
// 1. Connect to MongoDB
connectDB();

// 2. Check Elasticsearch Connection
checkElasticConnection();

// 3. Start the Real-Time IMAP Sync
// We wrap this in a timeout to let the server start first
// In a production app, this would be a separate worker process.
setTimeout(() => {
  initImapSync();
}, 5000); // Start sync 5 seconds after server boot

// --- Express App Setup ---
const app = express();

// Middleware
app.use(cors()); // Allow frontend to connect
app.use(express.json()); // Parse JSON bodies

// API Routes
app.use('/api', apiRoutes);

// Health Check Route
app.get('/', (req, res) => {
  res.send('ReachInbox Backend is running!');
});

export default app;