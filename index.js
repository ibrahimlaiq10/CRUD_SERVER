import express from 'express';
import dotenv from 'dotenv'; // Import dotenv
import ProductRoute from './routes/product.route.js';
import connectDB from './config/db.js';

// Load environment variables
dotenv.config();

const port = process.env.PORT || 3000;
const app = express();

app.use(express.json());

// Connect to the database
connectDB();


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

app.use("/api/products", ProductRoute);






