import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes';
import { errorHandler } from './middleware/errorHandler.middleware';
import { corsOptions } from './config/cors';

// Load variables
dotenv.config();

const app = express();

// Enable CORS with rules
app.use(cors(corsOptions));

// Standard middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mount routing endpoints
app.use('/api', apiRoutes);

// Global Error Handler
app.use(errorHandler);

export default app;
