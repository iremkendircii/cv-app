import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import prisma from '../config/database';

const router = Router();

router.use(authenticate);

// list applications for current user or employer
router.get('/', async (req, res) => {
  try {
    const user = (req as any).user;
    let apps;
    if (user.role === 'employer') {
      // show applications to jobs owned by employer
      apps = await prisma.application.findMany({
        where: { job: { employerId: user.userId } },
        include: { applicant: true, job: true },
      });
    } else {
      apps = await prisma.application.findMany({
        where: { applicantId: user.userId },
        include: { job: true },
      });
    }
    res.json({ success: true, data: apps });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const user = (req as any).user;
    const { jobId, coverLetter } = req.body;
    if (!jobId) return res.status(400).json({ success: false, message: 'jobId required' });
    const existing = await prisma.application.findUnique({
      where: { jobId_applicantId: { jobId, applicantId: user.userId } },
    });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Already applied' });
    }
    const app = await prisma.application.create({
      data: { jobId, applicantId: user.userId, coverLetter },
    });
    // increment counter for quick analytics
    await prisma.job.update({
      where: { id: jobId },
      data: { applicationsCount: { increment: 1 } },
    });
    res.json({ success: true, data: app });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Creation failed' });
  }
});

export default router;

