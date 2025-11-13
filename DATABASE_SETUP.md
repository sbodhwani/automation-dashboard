# Database Setup Instructions

## Method 1: Using MySQL Command Line
1. Open Command Prompt or PowerShell as Administrator
2. Navigate to your project directory: `cd "d:\Sonali\sbodhwani\Automation_Dashboard"`
3. Login to MySQL: `mysql -u root -p`
4. Enter your MySQL root password
5. Run the database setup: `source database/schema.sql`

## Method 2: Using MySQL Workbench (Recommended)
1. Open MySQL Workbench
2. Connect to your local MySQL server
3. Open the file: `database/schema.sql`
4. Execute the entire script (click the lightning bolt icon)

## Method 3: Manual Database Creation
1. Open MySQL Workbench or command line
2. Create database: `CREATE DATABASE automation_dashboard;`
3. Copy and paste the contents of `database/schema.sql` and execute

## Verification
After setup, you should see:
- Database: `automation_dashboard`
- Tables: `team_members`, `standup_entries`, `runs`, `automation_activities`, `backlog_items`
- Team members: Nachiket, Bhagyashree, Sonali, Alkesh, Onkar, Priyanka