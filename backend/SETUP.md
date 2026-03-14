# Backend Setup Instructions

## Prerequisites
- Node.js 18+ installed
- PostgreSQL database running
- Redis server running (optional, for caching)

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
```bash
# Copy the example environment file
cp env.example .env

# Edit .env with your actual values
# Required:
# - DATABASE_URL (PostgreSQL connection string)
# - JWT_SECRET (random secure string)
# - JWT_REFRESH_SECRET (random secure string)
```

### 3. Database Setup

**Important**: This project uses Prisma 5.x. If you have Prisma 7 installed globally, use the local version:

```bash
# Generate Prisma Client
npm run generate

# Run migrations
npm run migrate
```

If you encounter Prisma version conflicts, you can:
- Use `npx prisma@5` instead of `prisma`
- Or uninstall global Prisma: `npm uninstall -g prisma`

### 4. Start Development Server
```bash
npm run dev
```

The server will start on `http://localhost:3000`

## Troubleshooting

### Prisma Version Issues
If you see errors about Prisma schema format:
- Make sure you're using Prisma 5.x (specified in package.json)
- Use `npm run prisma` instead of `prisma` directly
- Or install Prisma 5 globally: `npm install -g prisma@5`

### Database Connection Issues
- Verify PostgreSQL is running
- Check DATABASE_URL format: `postgresql://user:password@host:port/database`
- Ensure database exists

### Missing Dependencies
If `npm install` fails:
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

