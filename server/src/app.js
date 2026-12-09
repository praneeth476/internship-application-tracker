import express from 'express';
import cors from 'cors';

import applicationRoutes from './routes/applicationRoutes.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();

// Allow requests from React frontend
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));

// Middleware to read JSON request bodies
app.use(express.json());

// Health check route
app.get('/', (req, res) => {
  res.json({
    message: 'Internship Application Tracker API is running!'
  });
});

// Internship application routes
app.use('/api/applications', applicationRoutes);

// Handle unknown routes
app.use((req, res, next) => {
  const error = new Error(
    `Route not found: ${req.method} ${req.originalUrl}`
  );

  error.statusCode = 404;
  next(error);
});

// Global error handling middleware
app.use(errorHandler);

export default app;
