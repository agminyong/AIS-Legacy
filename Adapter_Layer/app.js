import express from 'express';
import 'dotenv/config';
import authRoutes from './routes/authRoute.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});
