import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { VideoController } from '../controllers/video.controller';

const router = Router();

// All video endpoints require authentication
router.use(authenticate);

// Analyze video CV
router.post('/analyze', VideoController.analyzeVideo);

// Get specific analysis
router.get('/analysis/:analysisId', VideoController.getAnalysis);

// Get user's video analyses
router.get('/my-analyses', VideoController.getMyAnalyses);

// Get analyses for a candidate (employer access)
router.get('/user/:userId', authorize('employer', 'admin'), VideoController.getUserAnalyses);

// Legacy endpoints (kept for compatibility)
router.post('/initialize', (req, res) => {
  res.json({ success: true, data: {} });
});

router.post('/finalize', (req, res) => {
  res.json({ success: true, data: {} });
});

export default router;

