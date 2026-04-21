import * as AuthController from  '../controllers/authRouths.js';
import express from 'express';

const authRoutes = express.Router();

authRoutes.post('/register', AuthController.registerStudent);

export default authRoutes;