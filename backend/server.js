import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url'; // ⬅️ Needed for __dirname in ES modules

import connectDB from './config/db.js';
import userRoutes from './routes/users.js';
import experienceRoutes from './routes/experiences.js';

// ⬇️ Setup __dirname manually (since you're using import/export syntax)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ⬇️ Load .env from correct location
dotenv.config({ path: path.resolve(__dirname, './.env') });

console.log('✅ MONGO_URI from env:', process.env.MONGO_URI);

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/experiences', experienceRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
