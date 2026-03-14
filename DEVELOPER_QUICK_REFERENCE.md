# 🎓 DEVELOPER QUICK REFERENCE GUIDE

**Last Updated**: March 11, 2026

---

## 📚 ESSENTIAL DOCUMENTS

These documents are in the project root. **READ IN THIS ORDER**:

1. **README.md** - Project overview
2. **AUDIT_COMPLETION_SUMMARY.md** - What was audited and fixed (START HERE)
3. **COMPREHENSIVE_AUDIT_REPORT.md** - Detailed technical audit
4. **DEPLOYMENT_GUIDE.md** - How to deploy the project

---

## 🚀 QUICK START

### 1. Backend Setup (5 minutes)
```bash
cd backend
cp env.example .env
# Edit .env with your database URL
npm install
npm run generate
npm run migrate
npm run seed        # Optional: load test data
npm run dev
```

### 2. Mobile Setup (3 minutes)
```bash
cd mobile
npm install
# Update API_BASE_URL in api/client.ts if needed
npm start
```

### 3. Test the App
**Credentials** (after running seed):
- **Job Seeker**: seeker@example.com / Seeker1234
- **Employer**: employer@example.com / Employer1234

---

## 🐛 CRITICAL BUGS FIXED IN THIS AUDIT

> **These were critical bugs that broke the app**

1. **Video Analysis Endpoint** ❌→✅
   - File: `backend/src/controllers/video.controller.ts`
   - Issue: Accessing non-existent `req.userId`
   - Fix: Changed to `req.user?.userId`

2. **Job Routes** ❌→✅
   - File: `backend/src/routes/job.routes.ts`
   - Issue: Accessing `user.id` instead of `user.userId`
   - Fix: Changed all references to `user.userId`

3. **Application Routes** ❌→✅
   - File: `backend/src/routes/application.routes.ts`
   - Issue: Same as job routes
   - Fix: Changed all references to `user.userId`

4. **Camera Recording** ❌→✅
   - File: `mobile/app/cv-builder.tsx`
   - Issue: Wrong component type for camera ref
   - Fix: Changed ref type and method calls

5. **Package.json** ❌→✅
   - File: `backend/package.json`
   - Issue: Mobile packages in backend dependencies
   - Fix: Removed expo packages

6. **TypeScript Errors** ❌→✅
   - Files: Job seeker and employer layouts
   - Issue: Invalid icon and route paths
   - Fix: Corrected icons and paths

---

## 🏗️ ARCHITECTURE OVERVIEW

### Backend Structure
```
backend/src/
├── index.ts              # Express app entry
├── config/              # Database, logger
├── controllers/         # Request handlers (auth, video)
├── middleware/          # Auth, error handling, rate limits
├── routes/              # 6 API route modules
├── services/            # Business logic (auth, search, video)
├── utils/               # Helpers (errors, JWT, password)
├── validators/          # Input validation
└── types/               # TypeScript types
```

### Mobile Structure
```
mobile/app/
├── _layout.tsx          # Root layout
├── login.tsx            # Login screen
├── register.tsx         # Registration screen
├── cv-builder.tsx       # CV creation
├── (tabs)/              # Shared tabs layout
├── (job-seeker)/        # Job seeker feature routes
│   ├── dashboard.tsx
│   ├── jobs.tsx
│   ├── saved-jobs.tsx
│   └── profile.tsx
└── (employer)/          # Employer feature routes
    ├── dashboard.tsx
    ├── create-job.tsx
    ├── manage-jobs.tsx
    ├── applications.tsx
    ├── candidates.tsx
    └── analytics.tsx
```

### Database Models (30+)
- **Users**: User, RefreshToken, UserProfile, CompanyProfile
- **Jobs**: Job, JobSkill, Application
- **Skills**: Skill, UserSkill
- **Video**: VideoCV, VideoAnalysis
- **Learning**: Video analysis, CV analysis, Test results
- **Interviews**: Interview sessions, questions, answers

---

## 📡 API ENDPOINTS (18+)

### Auth
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/refresh` - Refresh token
- `POST /api/v1/auth/logout` - Logout

### Users
- `GET /api/v1/users/me` - Current user
- `GET /api/v1/users/:id` - User profile

### Jobs
- `GET /api/v1/jobs` - List jobs (with filters)
- `GET /api/v1/jobs/:id` - Job detail
- `GET /api/v1/jobs/mine` - My jobs (employer)
- `POST /api/v1/jobs` - Create job (employer)

### Applications
- `GET /api/v1/applications` - List applications
- `POST /api/v1/applications` - Apply to job

### Search
- `GET /api/v1/search/candidates` - Search candidates

### Video Analysis
- `POST /api/v1/videos/analyze` - Analyze video
- `GET /api/v1/videos/analysis/:id` - Get analysis
- `GET /api/v1/videos/my-analyses` - My analyses

---

## 🔐 AUTHENTICATION FLOW

```
1. User registers/logs in
2. Backend generates accessToken + refreshToken
3. Mobile stores both in AsyncStorage
4. API calls include Authorization header
5. On 401, automatically refresh token
6. If refresh fails, redirect to login
7. On logout, clear tokens
```

**Files**:
- Backend: `backend/src/middleware/auth.middleware.ts`
- Mobile: `mobile/context/AuthContext.tsx`, `mobile/utils/auth.ts`
- API Client: `mobile/api/client.ts`

---

## 📝 COMMON TASKS

### Add a New API Endpoint

1. **Create route** in `backend/src/routes/newfeature.routes.ts`
2. **Mount route** in `backend/src/index.ts`
3. **Add controller/service** if needed
4. **Test with curl/Postman**
5. **Add to mobile API client** in `mobile/api/client.ts`
6. **Use in screens** via `authFetch()` helper

### Add a New Mobile Screen

1. **Create file** in appropriate folder (tabs, job-seeker, employer)
2. **Add to _layout.tsx** navigation
3. **Use router** for navigation: `router.push('/path')`
4. **Call API** via client.ts functions
5. **Test on device/emulator**

### Database Changes

1. **Update schema** in `backend/prisma/schema.prisma`
2. **Run migration**: `npm run migrate dev --name description`
3. **Update seed** in `backend/prisma/seed.ts` if needed
4. **Test**: `npm run seed`

### Fix a Bug

1. **Find error** in logs or from user report
2. **Trace code** - use IDE's Go To Definition
3. **Write fix** - update relevant file
4. **Test** - locally first, then on device
5. **Verify** - test related features
6. **Commit** with clear message

---

## 🧪 TESTING FLOWS

### Auth Flow
1. Go to `/login`
2. Enter test credentials
3. Should redirect to dashboard
4. Check tokens in AsyncStorage (DevTools)
5. Logout from profile

### Job Listing
1. Navigate to jobs tab
2. Apply filters (remote, internship, etc.)
3. Search for text
4. Click job to see details
5. Apply to job (as job seeker)

### CV Builder
1. Go to profile → "CV Oluştur"
2. Fill in form
3. Add education/experience/skills
4. Try camera recording
5. Save CV
6. Check profile page for saved CV

### Employer Features
1. Login as employer
2. Create a new job
3. View in manage-jobs
4. View applications
5. Search candidates

---

## 🐛 DEBUGGING TIPS

### Backend
```bash
# Check logs
tail -f backend/logs/combined.log

# Database query
psql -U username -d recruitment_platform
SELECT * FROM users;

# API test
curl -X GET http://localhost:3000/api/v1/jobs \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Mobile
```bash
# Console logs
npm run start  # Shows console output
# Or use React Native Debugger

# Check AsyncStorage
await AsyncStorage.getAllKeys()

# Check network
Chrome DevTools > Network tab (for web)
```

---

## 📦 DEPENDENCIES

### Backend Key Packages
- **express** - Web framework
- **@prisma/client** - Database ORM
- **jsonwebtoken** - JWT tokens
- **bcrypt** - Password hashing
- **winston** - Logging
- **express-rate-limit** - Rate limiting
- **joi** - Input validation

### Mobile Key Packages
- **expo-router** - Navigation
- **expo-camera** - Camera access
- **react-native-async-storage** - Local storage
- **expo-media-library** - Video saving
- **react** - UI framework
- **react-native** - Mobile framework

---

## 🔗 USEFUL LINKS

- **Prisma Docs**: https://www.prisma.io/docs/
- **Expo Docs**: https://docs.expo.dev/
- **Express Docs**: https://expressjs.com/
- **React Native**: https://reactnative.dev/
- **PostgreSQL**: https://www.postgresql.org/docs/

---

## ⚡ PRO TIPS

1. **Use Prettier** for code formatting
2. **Use TypeScript strict mode** - catch errors early
3. **Test on real device** - emulators don't show all issues
4. **Use Redux DevTools** for state debugging
5. **Create feature branches** for development
6. **Write descriptive commit messages**
7. **Keep API responses consistent** - always use `{ success, data, message }`
8. **Handle errors gracefully** - show user-friendly messages

---

## 🆘 TROUBLESHOOTING

### Can't connect to backend from mobile
- Check `API_BASE_URL` in `mobile/api/client.ts`
- Use machine IP, not localhost
- Check firewall settings
- Backend must be running

### Database connection fails
- Check PostgreSQL is running
- Check DATABASE_URL in .env
- Try creating database manually

### TypeScript errors
- Run `npm run generate` (Prisma)
- Check type definitions
- Hover in IDE for quick fix suggestions

### Camera not working
- Check permissions (iOS: Settings > Camera)
- Make sure Camera component is imported correctly
- Test on real device (emulators sometimes have issues)

---

**Questions? Check the comprehensive audit report or documentation files.**

Keep calm. Debug systematically. Test thoroughly. Ship with confidence! 🚀
