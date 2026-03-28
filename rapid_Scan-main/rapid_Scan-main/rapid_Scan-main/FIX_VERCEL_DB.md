# Fix Internal Server Error on Vercel

The "Internal Server Error" happens because **your production database is empty**. You deployed the code, but you haven't created the tables or the admin user in the Vercel database yet.

Follow these steps to fix it:

## Step 1: Install Vercel CLI (if not installed)
Open your terminal in VS Code and run:
```bash
npm install -g vercel
```

## Step 2: Login to Vercel
```bash
vercel login
```
(Follow the instructions to log in with GitHub)

## Step 3: Link Your Project
```bash
vercel link
```
- Select your project scope (usually your username).
- Found project "attendance-system"? **Yes**.

## Step 4: Pull Environment Variables
This downloads the `DATABASE_URL` from Vercel to your local machine so you can run commands against the production DB.
```bash
vercel env pull .env.production.local
```

## Step 5: Push Database Schema
This creates the tables in your Vercel Postgres database.
```bash
# Windows PowerShell
$env:DATABASE_URL = (Get-Content .env.production.local | Select-String "POSTGRES_PRISMA_URL" | ForEach-Object { $_.ToString().Split('=')[1].Trim('"') })
npx prisma migrate deploy
```
*If the command above is too complex, you can manually copy the `POSTGRES_PRISMA_URL` from `.env.production.local` and replace `DATABASE_URL` in your `.env` file temporarily, then run `npx prisma migrate deploy`.*

## Step 6: Create Admin User (Seed)
Now that tables exist, you need to create the teacher account again (because it's a new database).

You can use the API to register since the tables now exist:
1. Open your deployed website: `https://your-project.vercel.app/teacher/login`
2. Toggle to **"Sign Up"**.
3. Create a new account (e.g., username: `admin`, password: `password`).

## Step 7: Test
Try logging in again. It should work now!

---

## Debugging
If it still fails, check the logs:
1. Go to Vercel Dashboard.
2. Click on your project.
3. Click **"Logs"** tab.
4. Look for the red error messages. They will tell you exactly what is wrong (e.g., "Table 'Student' does not exist").
