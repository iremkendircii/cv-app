import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware';
import prisma from '../config/database';

const router = Router();

// helper to restrict routes to authenticated employer/admin is provided by middleware

// basic filter parser
function buildWhere(query: any) {
  const where: any = { status: 'active' };
  if (query.jobType) where.jobType = query.jobType;
  if (query.locationType) where.locationType = query.locationType;
  if (query.search) {
    where.OR = [
      { title: { contains: query.search, mode: 'insensitive' } },
      { company: { contains: query.search, mode: 'insensitive' } },
      { description: { contains: query.search, mode: 'insensitive' } },
    ];
  }
  return where;
}

// public listing (visible to seekers)
router.get('/', async (req, res) => {
  try {
    // query params are used for basic filtering (search, jobType, etc.)
    const where = buildWhere(req.query);
    const jobs = await prisma.job.findMany({ where, include: { employer: { select: { email: true } } } });
    res.json({ success: true, data: jobs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// endpoint for employers/admins to fetch their own jobs
router.get('/mine', authenticate, authorize('employer', 'admin'), async (req, res) => {
  try {
    const user = (req as any).user;
    const jobs = await prisma.job.findMany({ where: { employerId: user.userId }, include: { employer: { select: { email: true } } } });
    res.json({ success: true, data: jobs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const job = await prisma.job.findUnique({
      where: { id: req.params.id },
      include: { employer: { select: { email: true } } },
    });
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
    res.json({ success: true, data: job });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/', authenticate, authorize('employer', 'admin'), async (req, res) => {
  try {
    const employerId = (req as any).user.userId;
    // ensure the job is immediately visible
    const jobData: any = { ...req.body, employerId, status: 'active' };
    const job = await prisma.job.create({ data: jobData });
    res.json({ success: true, data: job });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Creation failed' });
  }
});

export default router;

