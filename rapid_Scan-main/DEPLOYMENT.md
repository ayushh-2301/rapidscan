# Vercel Deployment Guide

## Prerequisites
- GitHub account
- Vercel account (free tier works)
- PostgreSQL database (we'll use Vercel Postgres)

## Step 1: Prepare Your Project

### 1.1 Update Prisma Schema for PostgreSQL
The current schema uses SQLite. For production, change to PostgreSQL:

```prisma
datasource db {
  provider = "postgresql"  // Changed from "sqlite"
  url      = env("DATABASE_URL")
}
```

### 1.2 Create `.gitignore` (if not exists)
```
node_modules/
.next/
.env
.env.local
*.db
*.db-journal
.vercel
```

### 1.3 Add Build Script to `package.json`
Ensure you have:
```json
"scripts": {
  "dev": "next dev -p 3002",
  "build": "prisma generate && next build",
  "start": "next start",
  "postinstall": "prisma generate"
}
```

## Step 2: Push to GitHub

### 2.1 Initialize Git (if not done)
```bash
git init
git add .
git commit -m "Initial commit - Attendance System"
```

### 2.2 Create GitHub Repository
1. Go to https://github.com/new
2. Create a new repository (e.g., "attendance-system")
3. **Don't** initialize with README (you already have code)

### 2.3 Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/attendance-system.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy to Vercel

### 3.1 Sign Up/Login to Vercel
1. Go to https://vercel.com
2. Sign up with GitHub (recommended)

### 3.2 Import Project
1. Click **"Add New Project"**
2. Select **"Import Git Repository"**
3. Choose your `attendance-system` repository
4. Click **"Import"**

### 3.3 Configure Project
- **Framework Preset**: Next.js (auto-detected)
- **Root Directory**: `./` (default)
- **Build Command**: `npm run build` (default)
- **Output Directory**: `.next` (default)

### 3.4 Add Environment Variables
Click **"Environment Variables"** and add:

```
DATABASE_URL=postgresql://...  (we'll get this in Step 4)
```

**Don't deploy yet!** We need to set up the database first.

## Step 4: Set Up Vercel Postgres

### 4.1 Create Database
1. In your Vercel project dashboard, go to **"Storage"** tab
2. Click **"Create Database"**
3. Select **"Postgres"**
4. Choose a region (closest to your users)
5. Click **"Create"**

### 4.2 Connect Database
1. After creation, click **"Connect"**
2. Copy the **`DATABASE_URL`** (starts with `postgresql://...`)
3. Go to **"Settings" → "Environment Variables"**
4. Add/Update `DATABASE_URL` with the copied value
5. Make sure it's available for **Production**, **Preview**, and **Development**

## Step 5: Deploy

### 5.1 Trigger Deployment
1. Go to **"Deployments"** tab
2. Click **"Redeploy"** (or push a new commit to GitHub)
3. Wait for build to complete (~2-3 minutes)

### 5.2 Run Database Migration
After successful deployment:
1. Go to your project settings
2. Navigate to **"Postgres" → "Data" → "Query"**
3. Or use Vercel CLI:

```bash
npm i -g vercel
vercel login
vercel env pull .env.local
npx prisma migrate deploy
```

## Step 6: Seed Initial Data

### 6.1 Create Admin Account
You have two options:

**Option A: Using Prisma Studio (Recommended)**
```bash
npx prisma studio --browser none
```
Then manually add an instructor record.

**Option B: API Call**
After deployment, make a POST request to:
```
https://your-app.vercel.app/api/auth/register
```
Body:
```json
{
  "username": "admin",
  "password": "your-secure-password"
}
```

## Step 7: Test Your Deployment

1. Visit your Vercel URL: `https://your-app.vercel.app`
2. Test teacher login
3. Create a class
4. Test student login and QR scanning

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify `DATABASE_URL` is set correctly

### Database Connection Error
- Verify `DATABASE_URL` format: `postgresql://user:password@host:port/database`
- Check if Vercel Postgres is in the same region
- Ensure migrations are applied

### Prisma Client Error
- Make sure `postinstall` script runs: `"postinstall": "prisma generate"`
- Redeploy if needed

## Important Notes

> [!WARNING]
> **Security Reminders:**
> - Change default admin password immediately
> - Use strong passwords in production
> - Consider implementing bcrypt for password hashing
> - Enable HTTPS (Vercel does this automatically)

> [!IMPORTANT]
> **Database Backups:**
> - Vercel Postgres free tier has limited backups
> - Consider upgrading for production use
> - Export data regularly

## Automatic Deployments

Once connected to GitHub:
- Every push to `main` branch triggers a production deployment
- Pull requests create preview deployments
- You can configure deployment branches in Vercel settings

## Custom Domain (Optional)

1. Go to **"Settings" → "Domains"**
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for SSL certificate (automatic)

---

**Your app is now live! 🎉**

Access it at: `https://your-project-name.vercel.app`
