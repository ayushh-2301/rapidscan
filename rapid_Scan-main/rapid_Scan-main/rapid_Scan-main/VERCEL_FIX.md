# Vercel Deployment Fix

## The Issue
The build error occurs because:
1. Prisma schema was still using SQLite (not supported on Vercel)
2. Prisma Client needs to be generated during build

## What I Fixed

### 1. Updated `prisma/schema.prisma`
```prisma
datasource db {
  provider = "postgresql"  // Changed from "sqlite"
  url      = env("DATABASE_URL")
}
```

### 2. Updated `package.json`
```json
{
  "scripts": {
    "build": "prisma generate && next build",
    "postinstall": "prisma generate"
  }
}
```

## Next Steps

### 1. Commit and Push Changes
```bash
git add .
git commit -m "Fix: Update to PostgreSQL for Vercel deployment"
git push origin main
```

### 2. In Vercel Dashboard

**Set Environment Variable:**
1. Go to your project settings
2. Navigate to "Environment Variables"
3. Add:
   - **Name**: `DATABASE_URL`
   - **Value**: Your Vercel Postgres connection string
   - **Environments**: Production, Preview, Development

**Get the Database URL:**
1. Go to "Storage" tab
2. Click on your Postgres database
3. Go to ".env.local" tab
4. Copy the `POSTGRES_PRISMA_URL` value
5. Use this as your `DATABASE_URL`

### 3. Redeploy
1. Go to "Deployments" tab
2. Click "Redeploy" on the latest deployment
3. Or push a new commit to trigger automatic deployment

### 4. After Successful Deployment

Run database migrations:

**Option A: Using Vercel CLI**
```bash
npm i -g vercel
vercel login
vercel link
vercel env pull .env.local
npx prisma migrate deploy
```

**Option B: Using Vercel Postgres Query**
1. Go to your Vercel Postgres database
2. Click "Query" tab
3. Run this SQL to create tables:

```sql
-- This will be generated from your migrations
-- Check prisma/migrations folder for the exact SQL
```

## Common Build Errors & Solutions

### Error: "Can't reach database server"
**Solution**: Make sure `DATABASE_URL` is set in Vercel environment variables

### Error: "Prisma Client not generated"
**Solution**: Ensure `postinstall` script is in package.json

### Error: "Invalid provider"
**Solution**: Use `postgresql` not `postgres` in schema.prisma

### Error: "Module not found: Can't resolve '@prisma/client'"
**Solution**: 
1. Make sure `@prisma/client` is in `dependencies` (not devDependencies)
2. Run `npm install` locally
3. Commit package-lock.json

## Verify Build Locally

Before pushing, test the build locally:

```bash
# Set a dummy DATABASE_URL for build test
$env:DATABASE_URL="postgresql://user:pass@localhost:5432/db"

# Test build
npm run build

# If successful, you should see:
# ✓ Compiled successfully
```

## Still Having Issues?

### Check Vercel Build Logs
1. Go to "Deployments" tab
2. Click on the failed deployment
3. Click "Building" to see full logs
4. Look for specific error messages

### Common Issues:
- Missing environment variables
- Wrong DATABASE_URL format
- Prisma version mismatch
- Missing dependencies in package.json

### Need Help?
Share the full build log error message for more specific troubleshooting.
