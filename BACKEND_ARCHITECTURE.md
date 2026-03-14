# Backend Architecture
## AI-Powered Recruitment Platform

**Version**: 1.0  
**Last Updated**: 2024  
**Architecture Pattern**: RESTful API + Microservices (Future-ready)  
**Database**: PostgreSQL (Primary) + Redis (Cache) + S3 (Storage)

---

## Table of Contents

1. [Technology Stack Decision](#1-technology-stack-decision)
2. [Architecture Overview](#2-architecture-overview)
3. [Database Schema](#3-database-schema)
4. [API Design](#4-api-design)
5. [Authentication & Authorization](#5-authentication--authorization)
6. [File & Video Storage Strategy](#6-file--video-storage-strategy)
7. [Security Best Practices](#7-security-best-practices)
8. [API Endpoint List](#8-api-endpoint-list)

---

## 1. Technology Stack Decision

### 1.1 Framework Choice: Node.js with Express.js

**Decision: Node.js + Express.js + TypeScript**

**Justification:**

#### Performance & Scalability
- **Non-blocking I/O**: Excellent for I/O-heavy operations (file uploads, API calls)
- **Event-driven**: Handles concurrent requests efficiently
- **Horizontal Scaling**: Easy to scale horizontally with load balancers
- **Microservices Ready**: Can easily split into microservices later

#### Ecosystem & Libraries
- **Rich Ecosystem**: Extensive npm packages for all needs
- **Video Processing**: Excellent libraries (ffmpeg, fluent-ffmpeg)
- **AI/ML Integration**: Strong support for AI services (OpenAI, TensorFlow.js)
- **File Handling**: Robust file upload libraries (multer, busboy)

#### Developer Experience
- **TypeScript**: Type safety and better developer experience
- **Fast Development**: Rapid prototyping and development
- **Large Community**: Extensive documentation and community support
- **Same Language**: Frontend (React Native) and backend can share types

#### Alternative Considered: Python (Django/FastAPI)
- **Pros**: Better for ML/AI, Django admin, strong ORM
- **Cons**: Slower for I/O operations, less suitable for real-time features
- **Decision**: Node.js chosen for better performance with video/file operations

### 1.2 Database Choice: PostgreSQL

**Decision: PostgreSQL**

**Justification:**
- **ACID Compliance**: Strong data consistency
- **JSON Support**: Native JSON/JSONB for flexible schemas
- **Full-text Search**: Built-in search capabilities
- **Scalability**: Handles large datasets efficiently
- **Relationships**: Excellent support for complex relationships
- **Open Source**: Cost-effective and well-supported

### 1.3 Cache: Redis

**Decision: Redis**

**Justification:**
- **High Performance**: In-memory caching for fast access
- **Session Storage**: Perfect for JWT token blacklisting
- **Rate Limiting**: Built-in support for rate limiting
- **Pub/Sub**: Real-time features support
- **Data Structures**: Rich data structures for complex caching

### 1.4 Storage: AWS S3

**Decision: AWS S3 (or compatible)**

**Justification:**
- **Scalability**: Unlimited storage capacity
- **CDN Integration**: Easy integration with CloudFront
- **Cost-effective**: Pay for what you use
- **Reliability**: 99.999999999% durability
- **Video Support**: Excellent for video file storage

### 1.5 Complete Tech Stack

```
Backend Framework: Node.js + Express.js + TypeScript
Database: PostgreSQL 15+
Cache: Redis 7+
Storage: AWS S3 (or MinIO for self-hosted)
Message Queue: Bull (Redis-based) for job processing
Video Processing: FFmpeg
AI/ML: OpenAI API / TensorFlow.js
Authentication: JWT (jsonwebtoken)
Validation: Joi / Zod
Testing: Jest + Supertest
Documentation: Swagger/OpenAPI
Monitoring: Winston (Logging) + Prometheus
```

---

## 2. Architecture Overview

### 2.1 System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Load Balancer                        │
└─────────────────────────────────────────────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
┌───────▼──────┐  ┌───────▼──────┐  ┌───────▼──────┐
│   API Server │  │   API Server │  │   API Server │
│  Instance 1  │  │  Instance 2   │  │  Instance N  │
└───────┬──────┘  └───────┬──────┘  └───────┬──────┘
        │                 │                 │
        └─────────────────┼─────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
┌───────▼──────┐  ┌───────▼──────┐  ┌───────▼──────┐
│  PostgreSQL  │  │    Redis     │  │  AWS S3      │
│   (Primary)  │  │   (Cache)    │  │  (Storage)   │
└──────────────┘  └──────────────┘  └──────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
┌───────▼──────┐  ┌───────▼──────┐  ┌───────▼──────┐
│  Background  │  │   AI/ML      │  │   CDN        │
│   Workers    │  │   Service    │  │  (CloudFront)│
└──────────────┘  └──────────────┘  └──────────────┘
```

### 2.2 Application Architecture

```
src/
├── config/              # Configuration files
├── controllers/         # Request handlers
├── services/            # Business logic
├── models/              # Database models
├── routes/              # API routes
├── middleware/          # Express middleware
├── utils/               # Utility functions
├── validators/          # Input validation
├── types/               # TypeScript types
├── jobs/                # Background jobs
└── tests/               # Test files
```

### 2.3 Request Flow

```
Client Request
    │
    ├─→ Load Balancer
    │
    ├─→ API Server
    │   ├─→ Middleware Stack
    │   │   ├─→ CORS
    │   │   ├─→ Rate Limiting
    │   │   ├─→ Authentication
    │   │   ├─→ Authorization
    │   │   └─→ Validation
    │   │
    │   ├─→ Controller
    │   │
    │   ├─→ Service Layer
    │   │   ├─→ Business Logic
    │   │   ├─→ Cache Check (Redis)
    │   │   ├─→ Database Query (PostgreSQL)
    │   │   └─→ External API Calls
    │   │
    │   └─→ Response
    │
    └─→ Client Response
```

---

## 3. Database Schema

### 3.1 Users & Authentication

```sql
-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('job_seeker', 'employer', 'admin')),
    email_verified BOOLEAN DEFAULT FALSE,
    email_verification_token VARCHAR(255),
    email_verification_expires TIMESTAMP,
    password_reset_token VARCHAR(255),
    password_reset_expires TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_users_email (email),
    INDEX idx_users_role (role),
    INDEX idx_users_active (is_active)
);

-- User Profiles Table (Job Seekers)
CREATE TABLE user_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    location VARCHAR(255),
    city VARCHAR(100),
    country VARCHAR(100),
    timezone VARCHAR(50),
    profile_picture_url TEXT,
    bio TEXT,
    linkedin_url TEXT,
    portfolio_url TEXT,
    github_url TEXT,
    website_url TEXT,
    has_completed_onboarding BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(user_id),
    INDEX idx_user_profiles_user_id (user_id),
    INDEX idx_user_profiles_location (location)
);

-- Company Profiles Table (Employers)
CREATE TABLE company_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_name VARCHAR(255) NOT NULL,
    company_size VARCHAR(50),
    industry VARCHAR(100),
    website_url TEXT,
    logo_url TEXT,
    description TEXT,
    location VARCHAR(255),
    city VARCHAR(100),
    country VARCHAR(100),
    verified BOOLEAN DEFAULT FALSE,
    verification_documents JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(user_id),
    INDEX idx_company_profiles_user_id (user_id),
    INDEX idx_company_profiles_verified (verified)
);
```

### 3.2 Video CVs & Media

```sql
-- Video CVs Table
CREATE TABLE video_cvs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255),
    video_url TEXT NOT NULL,
    thumbnail_url TEXT,
    duration_seconds INTEGER,
    file_size_bytes BIGINT,
    mime_type VARCHAR(50),
    status VARCHAR(20) DEFAULT 'processing' CHECK (status IN ('processing', 'ready', 'failed')),
    is_primary BOOLEAN DEFAULT FALSE,
    visibility VARCHAR(20) DEFAULT 'public' CHECK (visibility IN ('public', 'private', 'employers_only')),
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_video_cvs_user_id (user_id),
    INDEX idx_video_cvs_status (status),
    INDEX idx_video_cvs_primary (user_id, is_primary) WHERE is_primary = TRUE
);

-- Media Files Table (for additional files)
CREATE TABLE media_files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    file_type VARCHAR(50) NOT NULL CHECK (file_type IN ('resume', 'portfolio', 'certificate', 'other')),
    file_url TEXT NOT NULL,
    file_name VARCHAR(255),
    file_size_bytes BIGINT,
    mime_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_media_files_user_id (user_id),
    INDEX idx_media_files_type (file_type)
);
```

### 3.3 Skills & Experience

```sql
-- Skills Table
CREATE TABLE skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) UNIQUE NOT NULL,
    category VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_skills_name (name),
    INDEX idx_skills_category (category)
);

-- User Skills (Many-to-Many)
CREATE TABLE user_skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    skill_id UUID NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
    proficiency_level VARCHAR(20) CHECK (proficiency_level IN ('beginner', 'intermediate', 'advanced', 'expert')),
    years_of_experience INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(user_id, skill_id),
    INDEX idx_user_skills_user_id (user_id),
    INDEX idx_user_skills_skill_id (skill_id)
);

-- Work Experience Table
CREATE TABLE work_experiences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_name VARCHAR(255) NOT NULL,
    job_title VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE,
    is_current BOOLEAN DEFAULT FALSE,
    location VARCHAR(255),
    employment_type VARCHAR(50) CHECK (employment_type IN ('full_time', 'part_time', 'contract', 'internship', 'freelance')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_work_experiences_user_id (user_id),
    INDEX idx_work_experiences_dates (start_date, end_date)
);

-- Education Table
CREATE TABLE educations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    institution_name VARCHAR(255) NOT NULL,
    degree VARCHAR(255),
    field_of_study VARCHAR(255),
    start_date DATE,
    end_date DATE,
    grade VARCHAR(50),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_educations_user_id (user_id)
);
```

### 3.4 Jobs & Applications

```sql
-- Jobs Table
CREATE TABLE jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    company_id UUID REFERENCES company_profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    requirements TEXT,
    responsibilities TEXT,
    benefits TEXT,
    job_type VARCHAR(50) NOT NULL CHECK (job_type IN ('full_time', 'part_time', 'contract', 'internship', 'freelance', 'temporary')),
    location_type VARCHAR(50) CHECK (location_type IN ('remote', 'hybrid', 'onsite')),
    location VARCHAR(255),
    city VARCHAR(100),
    country VARCHAR(100),
    salary_min INTEGER,
    salary_max INTEGER,
    salary_currency VARCHAR(10) DEFAULT 'USD',
    salary_period VARCHAR(20) CHECK (salary_period IN ('hourly', 'monthly', 'yearly')),
    experience_level VARCHAR(50) CHECK (experience_level IN ('entry', 'mid', 'senior', 'executive')),
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused', 'closed', 'filled')),
    video_url TEXT,
    application_deadline DATE,
    views_count INTEGER DEFAULT 0,
    applications_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    published_at TIMESTAMP,
    
    INDEX idx_jobs_employer_id (employer_id),
    INDEX idx_jobs_status (status),
    INDEX idx_jobs_location (location_type, city, country),
    INDEX idx_jobs_salary (salary_min, salary_max),
    INDEX idx_jobs_type (job_type),
    INDEX idx_jobs_experience (experience_level),
    INDEX idx_jobs_published (published_at) WHERE status = 'active',
    FULLTEXT INDEX idx_jobs_search (title, description, requirements)
);

-- Job Skills (Many-to-Many)
CREATE TABLE job_skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    skill_id UUID NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
    is_required BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(job_id, skill_id),
    INDEX idx_job_skills_job_id (job_id),
    INDEX idx_job_skills_skill_id (skill_id)
);

-- Applications Table
CREATE TABLE applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    applicant_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    video_cv_id UUID REFERENCES video_cvs(id) ON DELETE SET NULL,
    custom_video_url TEXT,
    cover_letter TEXT,
    resume_url TEXT,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'viewed', 'shortlisted', 'interview', 'offer', 'rejected', 'withdrawn')),
    ai_match_score DECIMAL(5,2),
    ai_insights JSONB,
    viewed_at TIMESTAMP,
    shortlisted_at TIMESTAMP,
    rejected_at TIMESTAMP,
    rejection_reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(job_id, applicant_id),
    INDEX idx_applications_job_id (job_id),
    INDEX idx_applications_applicant_id (applicant_id),
    INDEX idx_applications_status (status),
    INDEX idx_applications_match_score (ai_match_score),
    INDEX idx_applications_created (created_at)
);

-- Application Status History
CREATE TABLE application_status_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    application_id UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
    status VARCHAR(20) NOT NULL,
    changed_by UUID REFERENCES users(id),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_status_history_application_id (application_id),
    INDEX idx_status_history_created (created_at)
);
```

### 3.5 Messaging & Communication

```sql
-- Conversations Table
CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    participant_one_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    participant_two_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    last_message_at TIMESTAMP,
    last_message_preview TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(participant_one_id, participant_two_id),
    INDEX idx_conversations_participant_one (participant_one_id),
    INDEX idx_conversations_participant_two (participant_two_id),
    INDEX idx_conversations_last_message (last_message_at)
);

-- Messages Table
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    message_type VARCHAR(20) DEFAULT 'text' CHECK (message_type IN ('text', 'image', 'video', 'file', 'application_link')),
    attachment_url TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_messages_conversation_id (conversation_id),
    INDEX idx_messages_sender_id (sender_id),
    INDEX idx_messages_created (created_at),
    INDEX idx_messages_unread (conversation_id, is_read) WHERE is_read = FALSE
);
```

### 3.6 AI & Matching

```sql
-- AI Match Scores Table
CREATE TABLE ai_match_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    application_id UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
    overall_score DECIMAL(5,2) NOT NULL,
    skills_match_score DECIMAL(5,2),
    experience_match_score DECIMAL(5,2),
    education_match_score DECIMAL(5,2),
    communication_score DECIMAL(5,2),
    cultural_fit_score DECIMAL(5,2),
    insights JSONB,
    model_version VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(application_id),
    INDEX idx_ai_match_scores_application_id (application_id),
    INDEX idx_ai_match_scores_overall (overall_score)
);

-- Video Analysis Table
CREATE TABLE video_analyses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    video_cv_id UUID NOT NULL REFERENCES video_cvs(id) ON DELETE CASCADE,
    transcript TEXT,
    sentiment_score DECIMAL(5,2),
    confidence_score DECIMAL(5,2),
    keywords JSONB,
    analysis_data JSONB,
    model_version VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(video_cv_id),
    INDEX idx_video_analyses_video_cv_id (video_cv_id)
);
```

### 3.7 Notifications & Activity

```sql
-- Notifications Table
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    data JSONB,
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_notifications_user_id (user_id),
    INDEX idx_notifications_unread (user_id, is_read) WHERE is_read = FALSE,
    INDEX idx_notifications_created (created_at)
);

-- Activity Log Table
CREATE TABLE activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id UUID,
    metadata JSONB,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_activity_logs_user_id (user_id),
    INDEX idx_activity_logs_action (action),
    INDEX idx_activity_logs_created (created_at)
);
```

### 3.8 System & Configuration

```sql
-- Refresh Tokens Table
CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(500) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    is_revoked BOOLEAN DEFAULT FALSE,
    revoked_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_refresh_tokens_user_id (user_id),
    INDEX idx_refresh_tokens_token (token),
    INDEX idx_refresh_tokens_expires (expires_at)
);

-- File Uploads Table (for tracking uploads)
CREATE TABLE file_uploads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    file_type VARCHAR(50) NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_size_bytes BIGINT NOT NULL,
    mime_type VARCHAR(50),
    upload_status VARCHAR(20) DEFAULT 'pending' CHECK (upload_status IN ('pending', 'uploading', 'processing', 'completed', 'failed')),
    s3_key TEXT,
    s3_url TEXT,
    metadata JSONB,
    error_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_file_uploads_user_id (user_id),
    INDEX idx_file_uploads_status (upload_status),
    INDEX idx_file_uploads_created (created_at)
);
```

---

## 4. API Design

### 4.1 API Structure

**Base URL**: `https://api.recruitment-platform.com/v1`

**Response Format**: JSON

**Standard Response Structure**:
```json
{
  "success": true,
  "data": {},
  "message": "Success message",
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100
  }
}
```

**Error Response Structure**:
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error message",
    "details": {}
  }
}
```

### 4.2 HTTP Status Codes

- `200 OK`: Successful GET, PUT, PATCH
- `201 Created`: Successful POST
- `204 No Content`: Successful DELETE
- `400 Bad Request`: Invalid request data
- `401 Unauthorized`: Authentication required
- `403 Forbidden`: Insufficient permissions
- `404 Not Found`: Resource not found
- `409 Conflict`: Resource conflict
- `422 Unprocessable Entity`: Validation error
- `429 Too Many Requests`: Rate limit exceeded
- `500 Internal Server Error`: Server error
- `503 Service Unavailable`: Service temporarily unavailable

### 4.3 Pagination

**Query Parameters**:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20, max: 100)
- `sort`: Sort field (default: created_at)
- `order`: Sort order - `asc` or `desc` (default: desc)

**Response**:
```json
{
  "data": [],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8,
    "hasNext": true,
    "hasPrev": false
  }
}
```

### 4.4 Filtering & Search

**Query Parameters**:
- `filter[field]=value`: Filter by field
- `search=query`: Full-text search
- `date_from`: Date range start
- `date_to`: Date range end

**Example**: `/api/v1/jobs?filter[status]=active&filter[job_type]=full_time&search=developer&salary_min=50000`

---

## 5. Authentication & Authorization

### 5.1 JWT Authentication

**Token Structure**:
```typescript
interface JWTPayload {
  userId: string;
  email: string;
  role: 'job_seeker' | 'employer' | 'admin';
  iat: number;
  exp: number;
}
```

**Token Types**:
1. **Access Token**: Short-lived (15 minutes), contains user info
2. **Refresh Token**: Long-lived (7 days), stored in database

### 5.2 Authentication Flow

```
1. User Login
   POST /api/v1/auth/login
   Body: { email, password }
   
2. Server Response
   {
     accessToken: "jwt_token",
     refreshToken: "refresh_token",
     expiresIn: 900,
     user: { id, email, role }
   }

3. Client stores tokens
   - Access Token: Memory (recommended) or Secure Storage
   - Refresh Token: Secure Storage

4. Subsequent Requests
   Header: Authorization: Bearer {accessToken}

5. Token Refresh (when access token expires)
   POST /api/v1/auth/refresh
   Body: { refreshToken }
   
6. Server Response
   {
     accessToken: "new_jwt_token",
     expiresIn: 900
   }
```

### 5.3 Role-Based Access Control (RBAC)

**Roles**:
- `job_seeker`: Can apply to jobs, manage profile
- `employer`: Can post jobs, view candidates
- `admin`: Full system access

**Permissions**:
```typescript
const permissions = {
  job_seeker: [
    'jobs:read',
    'jobs:apply',
    'profile:read',
    'profile:write',
    'applications:read',
    'applications:create',
    'messages:read',
    'messages:write',
  ],
  employer: [
    'jobs:read',
    'jobs:create',
    'jobs:update',
    'jobs:delete',
    'candidates:read',
    'applications:read',
    'applications:update',
    'messages:read',
    'messages:write',
  ],
  admin: [
    '*', // All permissions
  ],
};
```

**Middleware Implementation**:
```typescript
// middleware/authorize.ts
export const authorize = (...allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user; // From auth middleware
    
    if (!user) {
      return res.status(401).json({
        success: false,
        error: { code: 'UNAUTHORIZED', message: 'Authentication required' }
      });
    }
    
    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({
        success: false,
        error: { code: 'FORBIDDEN', message: 'Insufficient permissions' }
      });
    }
    
    next();
  };
};

// Usage
router.post('/jobs', authenticate, authorize('employer', 'admin'), createJob);
```

### 5.4 Security Headers

```typescript
// middleware/security.ts
export const securityHeaders = (req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  res.setHeader('Content-Security-Policy', "default-src 'self'");
  next();
};
```

---

## 6. File & Video Storage Strategy

### 6.1 Storage Architecture

```
Client Upload
    │
    ├─→ API Server (Multer)
    │   ├─→ Validate File
    │   ├─→ Generate Unique Key
    │   └─→ Upload to S3
    │
    ├─→ S3 Bucket
    │   ├─→ videos/ (Video files)
    │   ├─→ thumbnails/ (Video thumbnails)
    │   ├─→ resumes/ (PDF files)
    │   └─→ avatars/ (Profile pictures)
    │
    └─→ Background Worker
        ├─→ Process Video (FFmpeg)
        │   ├─→ Generate Thumbnail
        │   ├─→ Extract Metadata
        │   └─→ Transcode (if needed)
        │
        └─→ Update Database
```

### 6.2 Upload Flow

**1. Initialize Upload**:
```typescript
POST /api/v1/uploads/initialize
Body: {
  fileName: "video.mp4",
  fileSize: 52428800,
  fileType: "video",
  mimeType: "video/mp4"
}

Response: {
  uploadId: "uuid",
  uploadUrl: "presigned-s3-url",
  expiresIn: 3600
}
```

**2. Chunked Upload** (for large files):
```typescript
PUT {uploadUrl}
Headers: {
  Content-Type: "video/mp4",
  Content-Range: "bytes 0-5242879/52428800"
}
Body: <binary data>
```

**3. Finalize Upload**:
```typescript
POST /api/v1/uploads/finalize
Body: {
  uploadId: "uuid",
  metadata: {}
}

Response: {
  fileUrl: "https://cdn.example.com/videos/uuid.mp4",
  thumbnailUrl: "https://cdn.example.com/thumbnails/uuid.jpg",
  fileId: "uuid"
}
```

### 6.3 Video Processing

**Background Job** (using Bull):
```typescript
// jobs/video-processing.ts
import Queue from 'bull';

const videoQueue = new Queue('video-processing', {
  redis: { host: 'localhost', port: 6379 }
});

videoQueue.process(async (job) => {
  const { videoId, s3Key } = job.data;
  
  // Download from S3
  const videoFile = await downloadFromS3(s3Key);
  
  // Generate thumbnail
  const thumbnail = await generateThumbnail(videoFile);
  
  // Extract metadata
  const metadata = await extractMetadata(videoFile);
  
  // Upload thumbnail to S3
  const thumbnailUrl = await uploadToS3(thumbnail, `thumbnails/${videoId}.jpg`);
  
  // Update database
  await updateVideoCV(videoId, {
    thumbnailUrl,
    duration: metadata.duration,
    fileSize: metadata.size,
    status: 'ready'
  });
  
  // Trigger AI analysis
  await triggerVideoAnalysis(videoId);
});
```

### 6.4 CDN Integration

**CloudFront Distribution**:
- Origin: S3 Bucket
- Cache Policy: Aggressive caching for static assets
- Signed URLs: For private content
- Compression: Gzip/Brotli

**URL Structure**:
- Public: `https://cdn.example.com/videos/{id}.mp4`
- Private: `https://cdn.example.com/videos/{id}.mp4?signature={sig}&expires={exp}`

---

## 7. Security Best Practices

### 7.1 Input Validation

```typescript
// validators/user.validator.ts
import Joi from 'joi';

export const createUserSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).required(),
  role: Joi.string().valid('job_seeker', 'employer').required(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});
```

### 7.2 Password Security

```typescript
// utils/password.ts
import bcrypt from 'bcrypt';

export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 12;
  return bcrypt.hash(password, saltRounds);
};

export const comparePassword = async (
  password: string,
  hash: string
): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};
```

### 7.3 SQL Injection Prevention

- Use parameterized queries (Prisma/TypeORM)
- Never concatenate user input into SQL
- Validate all inputs
- Use ORM query builders

### 7.4 XSS Prevention

- Sanitize all user inputs
- Use Content Security Policy headers
- Escape output in templates
- Use libraries like `DOMPurify` for HTML content

### 7.5 Rate Limiting

```typescript
// middleware/rateLimiter.ts
import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';

export const apiLimiter = rateLimit({
  store: new RedisStore({
    client: redisClient,
  }),
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window
  message: 'Too many requests, please try again later',
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // 5 login attempts per window
  skipSuccessfulRequests: true,
});
```

### 7.6 CORS Configuration

```typescript
// config/cors.ts
export const corsOptions = {
  origin: (origin, callback) => {
    const allowedOrigins = [
      'https://app.recruitment-platform.com',
      'https://employer.recruitment-platform.com',
    ];
    
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
};
```

### 7.7 Environment Variables

```typescript
// config/env.ts
export const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET!,
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET!,
  dbUrl: process.env.DATABASE_URL!,
  redisUrl: process.env.REDIS_URL!,
  s3Bucket: process.env.S3_BUCKET!,
  s3Region: process.env.S3_REGION!,
  awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID!,
  awsSecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
};
```

---

## 8. API Endpoint List

### 8.1 Authentication Endpoints

```
POST   /api/v1/auth/register          Register new user
POST   /api/v1/auth/login              Login user
POST   /api/v1/auth/refresh           Refresh access token
POST   /api/v1/auth/logout             Logout user (revoke refresh token)
POST   /api/v1/auth/forgot-password    Request password reset
POST   /api/v1/auth/reset-password     Reset password with token
POST   /api/v1/auth/verify-email       Verify email address
POST   /api/v1/auth/resend-verification Resend verification email
```

### 8.2 User & Profile Endpoints

```
GET    /api/v1/users/me                Get current user
PATCH  /api/v1/users/me                Update current user
DELETE /api/v1/users/me                 Delete current user account

GET    /api/v1/users/:id/profile       Get user profile (public)
PATCH  /api/v1/users/me/profile         Update user profile
POST   /api/v1/users/me/profile/avatar  Upload profile picture
```

### 8.3 Video CV Endpoints

```
GET    /api/v1/video-cvs               List user's video CVs
POST   /api/v1/video-cvs                Create video CV record
GET    /api/v1/video-cvs/:id            Get video CV details
PATCH  /api/v1/video-cvs/:id            Update video CV
DELETE /api/v1/video-cvs/:id            Delete video CV
POST   /api/v1/video-cvs/:id/set-primary Set as primary video CV
```

### 8.4 Skills & Experience Endpoints

```
GET    /api/v1/skills                   List all skills (with search)
GET    /api/v1/skills/:id               Get skill details

GET    /api/v1/users/me/skills          Get user's skills
POST   /api/v1/users/me/skills          Add skill to user
DELETE /api/v1/users/me/skills/:id      Remove skill from user

GET    /api/v1/users/me/experience      Get user's work experience
POST   /api/v1/users/me/experience      Add work experience
PATCH  /api/v1/users/me/experience/:id Update work experience
DELETE /api/v1/users/me/experience/:id  Delete work experience

GET    /api/v1/users/me/education       Get user's education
POST   /api/v1/users/me/education        Add education
PATCH  /api/v1/users/me/education/:id    Update education
DELETE /api/v1/users/me/education/:id   Delete education
```

### 8.5 Job Endpoints

```
GET    /api/v1/jobs                     List jobs (with filters)
GET    /api/v1/jobs/:id                 Get job details
POST   /api/v1/jobs                     Create job (employer only)
PATCH  /api/v1/jobs/:id                 Update job (employer only)
DELETE /api/v1/jobs/:id                 Delete job (employer only)
POST   /api/v1/jobs/:id/publish         Publish job
POST   /api/v1/jobs/:id/pause           Pause job
POST   /api/v1/jobs/:id/close           Close job
GET    /api/v1/jobs/:id/applications    Get applications for job (employer)
GET    /api/v1/jobs/:id/analytics       Get job analytics (employer)
```

### 8.6 Application Endpoints

```
GET    /api/v1/applications             List user's applications
POST   /api/v1/applications              Create application
GET    /api/v1/applications/:id          Get application details
PATCH  /api/v1/applications/:id         Update application status (employer)
DELETE /api/v1/applications/:id         Withdraw application
GET    /api/v1/applications/:id/status  Get application status history
```

### 8.7 Messaging Endpoints

```
GET    /api/v1/conversations             List user's conversations
POST   /api/v1/conversations             Create/Get conversation
GET    /api/v1/conversations/:id         Get conversation details
GET    /api/v1/conversations/:id/messages Get messages in conversation
POST   /api/v1/conversations/:id/messages Send message
PATCH  /api/v1/messages/:id/read       Mark message as read
```

### 8.8 File Upload Endpoints

```
POST   /api/v1/uploads/initialize       Initialize file upload
POST   /api/v1/uploads/finalize         Finalize file upload
POST   /api/v1/uploads/cancel           Cancel file upload
GET    /api/v1/uploads/:id/status       Get upload status
```

### 8.9 Company Endpoints (Employer)

```
GET    /api/v1/companies/me              Get company profile
POST   /api/v1/companies/me              Create company profile
PATCH  /api/v1/companies/me              Update company profile
POST   /api/v1/companies/me/logo         Upload company logo
POST   /api/v1/companies/me/verify       Request verification
```

### 8.10 Search & Discovery Endpoints

```
GET    /api/v1/search/jobs               Search jobs
GET    /api/v1/search/candidates         Search candidates (employer)
GET    /api/v1/search/skills             Search skills
GET    /api/v1/filters/jobs              Get available job filters
GET    /api/v1/filters/candidates       Get available candidate filters
```

### 8.11 AI & Matching Endpoints

```
GET    /api/v1/applications/:id/match    Get AI match score
GET    /api/v1/video-cvs/:id/analysis    Get video analysis
POST   /api/v1/jobs/:id/match-candidates Get matched candidates (employer)
```

### 8.12 Notification Endpoints

```
GET    /api/v1/notifications             List notifications
GET    /api/v1/notifications/unread      Get unread notifications count
PATCH  /api/v1/notifications/:id/read    Mark notification as read
PATCH  /api/v1/notifications/read-all    Mark all as read
DELETE /api/v1/notifications/:id         Delete notification
```

### 8.13 Admin Endpoints

```
GET    /api/v1/admin/users               List all users
GET    /api/v1/admin/users/:id           Get user details
PATCH  /api/v1/admin/users/:id           Update user
DELETE /api/v1/admin/users/:id           Delete user
GET    /api/v1/admin/jobs                List all jobs
GET    /api/v1/admin/analytics           Get platform analytics
GET    /api/v1/admin/activity-logs      Get activity logs
```

---

## 9. Implementation Notes

### 9.1 Project Structure

```
backend/
├── src/
│   ├── config/           # Configuration
│   ├── controllers/      # Route handlers
│   ├── services/         # Business logic
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── middleware/       # Express middleware
│   ├── utils/            # Utilities
│   ├── validators/       # Input validation
│   ├── types/            # TypeScript types
│   ├── jobs/             # Background jobs
│   └── tests/            # Tests
├── prisma/               # Prisma schema & migrations
├── scripts/              # Utility scripts
└── package.json
```

### 9.2 Key Dependencies

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "typescript": "^5.0.0",
    "prisma": "^5.0.0",
    "@prisma/client": "^5.0.0",
    "jsonwebtoken": "^9.0.0",
    "bcrypt": "^5.1.0",
    "joi": "^17.9.0",
    "multer": "^1.4.5",
    "aws-sdk": "^2.1400.0",
    "redis": "^4.6.0",
    "bull": "^4.11.0",
    "fluent-ffmpeg": "^2.1.2",
    "winston": "^3.10.0",
    "helmet": "^7.0.0",
    "express-rate-limit": "^6.10.0",
    "cors": "^2.8.5"
  }
}
```

---

## Conclusion

This backend architecture provides:

✅ **Scalability**: Horizontal scaling with load balancers  
✅ **Security**: Comprehensive security measures  
✅ **Performance**: Caching, indexing, optimized queries  
✅ **Maintainability**: Clean code structure  
✅ **Type Safety**: TypeScript throughout  
✅ **Production-Ready**: Error handling, logging, monitoring  

The system is designed to handle high traffic, process video files efficiently, and provide a secure, scalable foundation for the recruitment platform.

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Maintained By**: Backend Engineering Team

