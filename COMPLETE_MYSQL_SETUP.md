# Complete MySQL Setup & Database Creation

## Step 1: Update .env file
1. Open `backend\.env`
2. Replace `your_mysql_password` with your actual MySQL root password

## Step 2: Create Database (Choose one method)

### Method A: Using MySQL Command Line
```bash
# Navigate to your project
cd "d:\Sonali\sbodhwani\Automation_Dashboard"

# Connect to MySQL (enter your password when prompted)
& "C:\Program Files\MySQL\MySQL Server 9.5\bin\mysql.exe" -u root -p

# In MySQL prompt, run:
source database/schema.sql;
```

### Method B: Using MySQL Workbench (Easier)
1. Open MySQL Workbench
2. Create a new connection to localhost:3306
3. Use username: `root` and your password
4. Open the file: `database/schema.sql`
5. Execute the entire script (⚡ lightning icon)

### Method C: Manual Database Setup
If above methods don't work, copy and paste these commands in MySQL:

```sql
CREATE DATABASE IF NOT EXISTS automation_dashboard;
USE automation_dashboard;

-- [Copy the entire content of database/schema.sql here]
```

## Step 3: Test Database Connection
After setting up the database, test your backend:

```bash
cd backend
npm run dev
```

You should see: `Connected to MySQL database`

## Step 4: Add MySQL to PATH (Optional but Recommended)
1. Press Win + X → System → Advanced system settings
2. Environment Variables → System variables → Path → Edit
3. Add: `C:\Program Files\MySQL\MySQL Server 9.5\bin`
4. Restart VS Code