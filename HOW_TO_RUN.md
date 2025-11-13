# 🚀 HOW TO RUN THE AUTOMATION DASHBOARD

## Step 1: Install MySQL (if not installed)
1. Download MySQL from: https://dev.mysql.com/downloads/mysql/
2. Install with default settings
3. **Remember your root password!**

## Step 2: Set Up Database

### Option A: Automatic Setup (Easiest)
Double-click `setup-database.bat` and enter your MySQL password when prompted.

### Option B: Manual Setup
1. Open PowerShell in project folder
2. Run: `& "C:\Program Files\MySQL\MySQL Server 9.5\bin\mysql.exe" -u root -p`
3. Enter your MySQL password
4. Run: `source database/schema.sql;`

### Option C: MySQL Workbench
1. Open MySQL Workbench
2. Connect to localhost:3306 (username: root)
3. Open file: `database/schema.sql`
4. Execute the script (⚡ icon)

## Step 3: Configure Backend
1. Go to `backend` folder
2. Copy `.env.example` to `.env`
3. Edit `.env` and add your MySQL password:
   ```
   DB_PASSWORD=your_mysql_password_here
   ```

## Step 4: Install Dependencies
Open terminal in the main folder and run:
```bash
npm run install:all
```

## Step 5: Run the Application

### Option A: Run Both Servers Together
```bash
npm run dev
```

### Option B: Run Servers Separately

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend  
npm start
```

## Step 6: Access Your Dashboard
- **Frontend (Main App)**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🎉 You're Ready!
Your automation dashboard should now be running with:
- ✅ Daily Standup tracking
- ✅ Runs tracker
- ✅ Automation activities
- ✅ Backlog items
- ✅ Pre-loaded team members (Nachiket, Bhagyashree, Sonali, Alkesh, Onkar, Priyanka)

## 🔧 Troubleshooting

### Port Already in Use?
If you get port errors, kill the processes:
```bash
# Kill process on port 3000
npx kill-port 3000

# Kill process on port 5000  
npx kill-port 5000
```

### MySQL Connection Error?
1. Make sure MySQL is running
2. Check your password in `.env`
3. Verify database exists: `SHOW DATABASES;`

### Need Help?
Check the full README.md for detailed information!