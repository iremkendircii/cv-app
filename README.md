# AI-Powered Video CV & Smart Recruitment Platform

A comprehensive recruitment platform that transforms traditional CVs into engaging video-first profiles, leveraging AI to match talent with opportunities.

## 📁 Project Structure

```
.
├── backend/                 # Node.js/TypeScript Backend API
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Request handlers
│   │   ├── services/       # Business logic
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Express middleware
│   │   └── utils/          # Utility functions
│   ├── prisma/             # Database schema
│   └── package.json
│
├── frontend/               # Flutter Mobile App
│   ├── lib/
│   │   ├── core/           # Core functionality
│   │   ├── features/       # Feature modules
│   │   └── main.dart
│   └── pubspec.yaml
│
├── ai_services/            # Python AI/ML Services
│   ├── src/
│   │   └── video_analysis.py
│   └── requirements.txt
│
└── docs/                   # Documentation
    ├── PRODUCT_DESIGN_DOCUMENT.md
    ├── FRONTEND_ARCHITECTURE.md
    ├── BACKEND_ARCHITECTURE.md
    ├── AI_SYSTEM_ARCHITECTURE.md
    ├── VIDEO_CV_SYSTEM.md
    ├── FILTERING_SYSTEM.md
    └── PRODUCT_ROADMAP.md
```

## 🚀 Quick Start

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npx prisma generate
npx prisma migrate dev
npm run dev
```

### Frontend Setup

```bash
cd frontend
flutter pub get
flutter run
```

### AI Services Setup

```bash
cd ai_services
pip install -r requirements.txt
python src/video_analysis.py
```

## 📚 Documentation

- [Product Design Document](PRODUCT_DESIGN_DOCUMENT.md)
- [Frontend Architecture](FRONTEND_ARCHITECTURE.md)
- [Backend Architecture](BACKEND_ARCHITECTURE.md)
- [AI System Architecture](AI_SYSTEM_ARCHITECTURE.md)
- [Video CV System](VIDEO_CV_SYSTEM.md)
- [Filtering System](FILTERING_SYSTEM.md)
- [Product Roadmap](PRODUCT_ROADMAP.md)

## 🛠️ Tech Stack

**Backend:**
- Node.js + Express + TypeScript
- PostgreSQL + Prisma
- Redis
- AWS S3
- JWT Authentication

**Frontend:**
- Flutter (iOS & Android)
- BLoC State Management
- GoRouter Navigation

**AI/ML:**
- Python
- OpenAI Whisper (STT)
- Sentence Transformers (Embeddings)
- NLTK, spaCy (NLP)

## 📝 Features

### MVP Features
- ✅ User authentication (Job Seekers & Employers)
- ✅ Video CV recording (1-minute limit)
- ✅ Job posting and discovery
- ✅ Application management
- ✅ Basic messaging

### Phase 2 Features (Planned)
- 🔄 AI-powered matching
- 🔄 Advanced filtering
- 🔄 Video analysis
- 🔄 Team collaboration
- 🔄 Analytics dashboard

## 🔐 Environment Variables

See `.env.example` files in each directory for required environment variables.

## 📄 License

Proprietary - All Rights Reserved

## 👥 Team

- Backend Engineering
- Frontend Engineering
- AI/ML Engineering
- Product & Design

