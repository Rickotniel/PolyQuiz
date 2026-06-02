import express from 'express';
import { updateScore } from '../controllers/scoreController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/score', authMiddleware, updateScore);

export default router;