# Fix Provider Mismatch (SQLite vs PostgreSQL)

The error happens because your migration files were created for **SQLite**, but now you are trying to use them on **PostgreSQL**.

Since this is a fresh deployment, we can simply reset the migrations.

## Step 1: Delete Old Migrations
Delete the `migrations` folder inside `prisma`.
- **Delete:** `C:\Users\AMRIT RAJ\Desktop\Attendance_system\prisma\migrations`
- *Do NOT delete `schema.prisma`.*

## Step 2: Create New Migration for PostgreSQL
Run this command to create a fresh migration compatible with PostgreSQL.
*(Make sure you still have the `$env:DATABASE_URL` set from the previous step, or re-run the command below with your URL)*

```powershell
$env:DATABASE_URL="YOUR_COPIED_URL"; npx prisma migrate dev --name init_postgres
```
*Replace `YOUR_COPIED_URL` with the one from `.env.production.local`.*

This command will:
1.  Connect to your Vercel DB.
2.  Create the tables.
3.  Create a new migration file in `prisma/migrations`.

## Step 3: Verify
If it asks to reset the database, say **yes**.
Once it finishes, your Vercel database is ready!

## Step 4: Create Admin User
Go to your deployed site and **Sign Up** again.
