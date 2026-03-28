# Fix Vercel Migration Error

The error `the URL must start with the protocol postgresql://` means the `DATABASE_URL` variable was empty or invalid when you ran the command.

Let's do it the manual (foolproof) way.

## Step 1: Get the Connection String
1. Open the file `.env.production.local` (it was created in Step 4).
2. Find the line starting with `POSTGRES_PRISMA_URL=`.
3. Copy the **entire value** inside the quotes. It should look like:
   `postgresql://default:password@ep-something.region.postgres.vercel-storage.com:5432/verceldb?sslmode=require`

## Step 2: Run Migration Manually
Paste the command below into your terminal, replacing `YOUR_COPIED_URL` with the value you just copied.

**For PowerShell:**
```powershell
$env:DATABASE_URL="YOUR_COPIED_URL"; npx prisma migrate deploy
```

**Example:**
```powershell
$env:DATABASE_URL="postgresql://default:xyz@ep-test.us-east-1.postgres.vercel-storage.com:5432/verceldb?sslmode=require"; npx prisma migrate deploy
```

## Step 3: Verify
If it says "Datasource 'db': PostgreSQL database...", then it worked!

## Step 4: Create Admin User
Now go to your deployed site (`https://your-app.vercel.app/teacher/login`) and **Sign Up** to create your admin account.
