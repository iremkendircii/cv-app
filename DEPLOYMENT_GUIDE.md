# 🚀 QUICK DEPLOYMENT GUIDE

**Last Updated**: March 11, 2026  
**Status**: ✅ All systems GO

---

## 📋 PRE-DEPLOYMENT CHECKLIST

### Environment Setup
- [ ] PostgreSQL v12+ installed and running
- [ ] Node.js v16+ installed
- [ ] Redis installed (optional for rate limiting)
- [ ] AWS account with S3 bucket (for video storage)

### Backend Setup

#### 1. Environment Configuration
Create `.env` file in `backend/` directory:
```bash
cp backend/env.example backend/.env
```

Edit `backend/.env`:
```env
# Server
NODE_ENV=production
PORT=3000

# Database (Required)
DATABASE_URL=postgresql://username:password@localhost:5432/recruitment_platform
DIRECT_URL=postgresql://username:password@localhost:5432/recruitment_platform

# JWT (Generate secure random strings)
JWT_SECRET=your-super-secret-jwt-key-min-32-chars-required-change-this
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars-required-change-this
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Redis (Optional)
REDIS_URL=redis://localhost:6379

# AWS S3 (For video storage)
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_REGION=us-east-1
S3_BUCKET=recruitment-videos
S3_VIDEO_BUCKET=recruitment-videos

# OpenAI (For AI features)
OPENAI_API_KEY=sk-your-openai-api-key

# CORS
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001,http://192.168.1.x

# Logging
LOG_LEVEL=info
```

#### 2. Install Dependencies
```bash
cd backend
npm install
```

#### 3. Setup Database
```bash
# Generate Prisma client
npm run generate

# Run migrations (creates tables)
npm run migrate

# Seed test data (optional)
npm run seed
```

#### 4. Start Backend Server
```bash
# Development
npm run dev

# Production
npm run build
npm start
```

**Expected Output**:
```
Server running on port 3000
Environment: production
```

#### 5. Verify Backend
```bash
curl http://localhost:3000/health
# Response: {"status": "ok", "timestamp": "2026-03-11..."}
```

---

### Mobile App Setup

#### 1. Install Dependencies
```bash
cd mobile
npm install
```

#### 2. Update API Configuration
Edit `mobile/api/client.ts` line 12:
```typescript
// For native device (replace with your server IP)
export const API_BASE_URL = Platform.OS === 'web'
  ? 'http://localhost:3000'
  : 'http://YOUR_BACKEND_IP:3000';
```

#### 3. Start Development Server
```bash
npm start

# Choose platform:
# Press 'i' for iOS simulator
# Press 'a' for Android emulator
# Press 'w' for web
```

#### 4. Run on Physical Device
```bash
# Android
npm run android

# iOS
npm run ios

# Web
npm run web
```

#### 5. Build for Deployment
```bash
# Android
expo build:android

# iOS
expo build:ios

# Web
npm run build
```

---

## 🧪 QUICK TESTING FLOW

### Test User Accounts
After running `npm run seed`, use these credentials:

**Job Seeker**:
```
Email: seeker@example.com
Password: Seeker1234
```

**Employer**:
```
Email: employer@example.com
Password: Employer1234
```

### Basic Test Sequence
1. **Login** as job seeker
   - Should redirect to (job-seeker)/dashboard
   - View health status on login screen

2. **Browse Jobs**
   - Navigate to jobs tab
   - Test filters (remote, internship, full-time)
   - Click on a job to see details

3. **CV Builder**
   - Go to profile → "CV Oluştur"
   - Fill in personal info
   - Add education, experience, skills
   - Try camera recording
   - Save CV

4. **Back to Employer**
   - Logout and login as employer
   - Should show (employer) layout
   - Create a new job
   - View applications

---

## 🔧 TROUBLESHOOTING

### Backend Issues

**"Cannot find module '@prisma/client'"**
```bash
npm install
npm run generate
```

**"Database connection failed"**
- Check DATABASE_URL in .env
- Verify PostgreSQL is running: `sudo service postgresql status`
- Create database: `createdb recruitment_platform`

**"Port 3000 already in use"**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
# Or change PORT in .env to 3001
```

**"CORS error when connecting from mobile"**
- Update ALLOWED_ORIGINS in .env
- For localhost testing: use machine's IP address, not "localhost"
- Find IP: `ipconfig getifaddr en0` (Mac) or `ipconfig` (Windows)

### Mobile Issues

**"Cannot reach backend"**
- Check API_BASE_URL in `mobile/api/client.ts`
- Verify backend is running: `curl http://YOUR_IP:3000/health`
- Check firewall settings
- For Android emulator: use `10.0.2.2` instead of `localhost`

**"Camera permission denied"**
- On Android: Go to Settings → Apps → Permissions → Camera
- On iOS: Go to Settings → Privacy → Camera
- Reinstall app to prompt for permissions

**"Video upload fails"**
- Check available disk space
- Verify AWS S3 credentials if using S3
- Check video file size limits (10MB max in code)

---

## 📊 MONITORING & LOGS

### Backend Logs
Logs are stored in `backend/logs/`:
- `combined.log` - All logs
- `error.log` - Errors only

View live:
```bash
tail -f backend/logs/combined.log
```

### Check Database
```bash
# Connect to PostgreSQL
psql -U username -d recruitment_platform

# View tables
\dt

# View users
SELECT id, email, role FROM users;

# View jobs
SELECT id, title, status FROM jobs;

# Exit
\q
```

---

## 🔒 SECURITY CHECKLIST (BEFORE PRODUCTION)

- [ ] Generate new JWT secrets (long random strings)
- [ ] Set NODE_ENV=production
- [ ] Set LOG_LEVEL=warn
- [ ] Enable HTTPS/TLS on server
- [ ] Set ALLOWED_ORIGINS to real domain only
- [ ] Verify AWS S3 bucket permissions (private)
- [ ] Rotate API keys regularly
- [ ] Enable Redis for rate limiting
- [ ] Set up SSL certificate (Let's Encrypt)
- [ ] Regular security updates

---

## 📈 PERFORMANCE OPTIMIZATION

### Caching
- Enable Redis for token blacklists
- Cache job listings (1 hour TTL)
- Cache user profiles (30 minutes TTL)

### Database
```sql
-- Create indexes for common queries
CREATE INDEX idx_jobs_status ON jobs(status);
CREATE INDEX idx_jobs_employer ON jobs(employerId);
CREATE INDEX idx_applications_user ON applications(applicantId);
CREATE INDEX idx_users_email ON users(email);
```

### Mobile
- Use React.memo for expensive components
- Implement FlatList virtualization
- Compress images before upload
- Lazy load screens

---

## 🆘 SUPPORT

### Documentation Files
- `COMPREHENSIVE_AUDIT_REPORT.md` - Full audit details
- `BACKEND_ARCHITECTURE.md` - Backend design
- `FRONTEND_ARCHITECTURE.md` - Frontend design
- `PRODUCT_DESIGN_DOCUMENT.md` - Product specs

### Common Commands Reference
```bash
# Backend
npm run dev              # Start dev server
npm run build           # Build for production
npm run migrate         # Run database migrations
npm run seed           # Seed test data
npm run lint           # Check code quality
npm test               # Run tests

# Mobile
npm start              # Start dev server
npm run android        # Build for Android
npm run ios           # Build for iOS
npm run web           # Build for web
npm run lint          # Check code quality
```

---

**Ready to deploy?** Follow the steps above in order, and your application will be up and running! 🎉
