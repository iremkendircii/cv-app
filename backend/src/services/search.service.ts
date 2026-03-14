import prisma from '../config/database';
import { CandidateFilters } from '../types/filters';

export class SearchService {
  async searchCandidates(
    filters: CandidateFilters,
    page: number = 1,
    limit: number = 20
  ) {
    const offset = (page - 1) * limit;

    const where: any = {
      role: 'job_seeker',
      isActive: true,
    };

    // Skills filter
    if (filters.skills?.length) {
      where.userSkills = {
        some: {
          skillId: {
            in: filters.skills,
          },
        },
      };
    }

    // Experience filter
    if (filters.experienceYears) {
      // This would require aggregation - simplified for now
    }

    // Location filter
    if (filters.remoteOnly) {
      where.userProfile = {
        location: {
          contains: 'Remote',
        },
      };
    }

    // Video CV filter
    if (filters.hasVideoCV !== undefined) {
      where.videoCVs = filters.hasVideoCV
        ? {
            some: {
              status: 'ready',
            },
          }
        : {
            none: {},
          };
    }

    const [candidates, total] = await Promise.all([
      prisma.user.findMany({
        where,
        include: {
          profile: true,
          videoCVs: {
            where: { status: 'ready' },
            take: 1,
          },
        },
        skip: offset,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      prisma.user.count({ where }),
    ]);

    return {
      candidates,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}

