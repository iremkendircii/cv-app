import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../src/utils/password';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Test job seeker kullanıcısı
  const jobSeeker = await prisma.user.upsert({
    where: { email: 'seeker@example.com' },
    update: {},
    create: {
      email: 'seeker@example.com',
      passwordHash: await hashPassword('Seeker1234'),
      role: 'job_seeker',
      isActive: true,
    },
  });

  console.log('Created/Updated job seeker:', jobSeeker);

  // Employer test kullanıcısı
  const employer = await prisma.user.upsert({
    where: { email: 'employer@example.com' },
    update: {},
    create: {
      email: 'employer@example.com',
      passwordHash: await hashPassword('Employer1234'),
      role: 'employer',
      isActive: true,
    },
  });

  console.log('Created/Updated employer:', employer);

  // Test iş ilanları oluştur
  const job1 = await prisma.job.upsert({
    where: { id: 'job-1' },
    update: {},
    create: {
      id: 'job-1',
      employerId: employer.id,
      title: 'Senior React Developer',
      description: 'We are looking for an experienced React developer with 5+ years of experience.',
      requirements: 'React, TypeScript, Node.js, PostgreSQL',
      responsibilities: 'Develop and maintain React applications, code review, mentoring junior developers',
      benefits: 'Health insurance, remote work, flexible schedule',
      jobType: 'full_time',
      locationType: 'remote',
      location: 'İstanbul',
      salaryMin: 5000,
      salaryMax: 8000,
      salaryCurrency: 'USD',
      salaryPeriod: 'monthly',
      experienceLevel: 'senior',
      status: 'active',
    },
  });

  console.log('Created job 1:', job1);

  const job2 = await prisma.job.upsert({
    where: { id: 'job-2' },
    update: {},
    create: {
      id: 'job-2',
      employerId: employer.id,
      title: 'Full Stack Developer',
      description: 'Build scalable web applications using modern technologies.',
      requirements: 'Node.js, React, MongoDB, AWS',
      responsibilities: 'Frontend and backend development, database design, API development',
      benefits: 'Competitive salary, stock options, learning budget',
      jobType: 'full_time',
      locationType: 'hybrid',
      location: 'Ankara',
      salaryMin: 4000,
      salaryMax: 6500,
      salaryCurrency: 'USD',
      salaryPeriod: 'monthly',
      experienceLevel: 'mid',
      status: 'active',
    },
  });

  console.log('Created job 2:', job2);

  const job3 = await prisma.job.upsert({
    where: { id: 'job-3' },
    update: {},
    create: {
      id: 'job-3',
      employerId: employer.id,
      title: 'UI/UX Designer Internship',
      description: 'Join our design team as an intern and learn industry best practices.',
      requirements: 'Figma, Adobe XD, UI Design knowledge',
      responsibilities: 'Design mockups, user research, design system maintenance',
      benefits: 'Mentorship, portfolio building, flexible hours',
      jobType: 'internship',
      locationType: 'remote',
      location: 'Remote',
      salaryMin: 500,
      salaryMax: 1000,
      salaryCurrency: 'USD',
      salaryPeriod: 'monthly',
      experienceLevel: 'entry',
      status: 'active',
    },
  });

  console.log('Created job 3:', job3);

  console.log('Database seed completed successfully!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('Seed error:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
