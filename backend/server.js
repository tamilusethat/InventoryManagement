
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

import productRoutes from './routes/productRoutes.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Product API routes
app.use('/api/products', productRoutes);

// Root route
app.get('/', (req, res) => {
    res.send('Inventory Management API is running');
});

// Server configuration
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Connect MongoDB and start server
if (!MONGO_URI) {
    console.error('MONGO_URI is missing in .env');
    process.exit(1);
}

try {
    await mongoose.connect(MONGO_URI);

    console.log('MongoDB Atlas connected successfully');

    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on port ${PORT}`);
    });

} catch (error) {
    console.error('Database connection failed:', error.message);
    process.exit(1);
}
