import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { SearchService } from '../services/search.service';

const router = Router();
const searchService = new SearchService();

router.use(authenticate);

// Allows employers (and job seekers) to filter candidates; employers can also supply AI criteria
router.get('/candidates', async (req, res) => {
  try {
    const filters = req.query || {};
    // convert some params to proper types
    const page = parseInt((req.query.page as string) || '1', 10);
    const limit = parseInt((req.query.limit as string) || '20', 10);
    const result = await searchService.searchCandidates(filters as any, page, limit);
    res.json({ success: true, data: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Search failed' });
  }
});

router.get('/jobs', async (req, res) => {
  try {
    // similar to jobRoutes but simplified
    res.json({ success: true, data: [] });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Search failed' });
  }
});

export default router;

