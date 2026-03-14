import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { AuthRequest } from '../middleware/auth.middleware';
import prisma from '../config/database';

const router = Router();

// All routes require authentication
router.use(authenticate);

router.get('/me', (req: AuthRequest, res) => {
  res.json({
    success: true,
    data: req.user,
  });
});

// public profile endpoint for a user
router.get('/:id', async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        role: true,
        profile: true,
        userSkills: {
          include: { skill: true },
        },
      },
    });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, data: user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

export default router;

