import express from 'express';
import {
  chatWithAI,
  getRecommendations,
  analyzeIntent
} from '../controllers/aiController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/chat', chatWithAI);
router.post('/recommendations', getRecommendations);

// Admin only routes
router.post('/analyze-intent', protect, authorize('admin'), analyzeIntent);

export default router;
