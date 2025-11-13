# 🚀 Automation Dashboard

**Professional Dashboard for Automation Teams - Accessible Worldwide**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0+-orange.svg)](https://mysql.com/)

## 🌐 Live Demo
- **Frontend**: https://yourusername.github.io/automation-dashboard
- **API**: https://your-app.railway.app

## ✨ Features

### 📋 **Daily Standup Tracker**
- Log daily activities and blockers
- PTO tracking with visual indicators
- Date-wise filtering and search
- Team member activity overview

### 🚀 **Runs Tracker** 
- Monitor test execution and automation runs
- Track run status, duration, and environment
- Execution history and analytics

### ⚙️ **Automation Activities**
- Track automation tasks and progress
- Priority management and assignment
- Estimated vs actual hours tracking

### 📦 **Backlog Management**
- Manage project backlog items
- Story points and priority tracking
- Assignment and status management

### 🐛 **SPR Tracker**
- Track Software Problem Reports
- Component and environment tracking
- Status and resolution tracking

### 🔗 **Important Links**
- Quick access to important resources
- Team collaboration tools

## 🏗️ Architecture

### **Frontend (React 18)**
- Modern React with Hooks
- React Router for navigation
- Axios for API calls
- Responsive CSS design
- GitHub Pages deployment

### **Backend (Node.js + Express)**
- RESTful API architecture
- MySQL database integration
- Security middleware (Helmet, CORS)
- Rate limiting and error handling
- Railway deployment ready

### **Database (MySQL)**
- Normalized database design
- Foreign key relationships
- Optimized queries and indexing

## 🚀 Deployment

### **Worldwide Access Setup**
This project is configured for global deployment:

1. **Frontend**: Deployed on GitHub Pages (Free)
2. **Backend**: Deployed on Railway (Free tier)
3. **Database**: MySQL on Railway (Free tier)

### **Environment Configuration**

#### **Development**
```bash
# Frontend
PORT=3000
REACT_APP_API_URL=http://localhost:5000

# Backend  
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=automation_dashboard
```

#### **Production**
```bash
# Frontend (GitHub Pages)
REACT_APP_API_URL=https://your-app.railway.app

# Backend (Railway)  
DATABASE_URL=mysql://user:pass@host:port/db
NODE_ENV=production
```

## 🛠️ Local Development

### **Prerequisites**
- Node.js 18+ 
- MySQL 8.0+
- Git

### **Quick Start**
```bash
# Clone repository
git clone https://github.com/yourusername/automation-dashboard
cd automation-dashboard

# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Set up database
mysql -u root -p < database/schema.sql

# Configure environment
cp backend/.env.example backend/.env
# Update database credentials in backend/.env

# Start development servers
cd backend && npm run dev    # Backend on :5000
cd frontend && npm start     # Frontend on :3000
```

### **Database Setup**
```sql
CREATE DATABASE automation_dashboard;
USE automation_dashboard;

-- Import schema
source database/schema.sql;

-- Insert sample data  
source database/sample_data.sql;
```

## 🚀 Deployment Guide

### **1. Deploy Backend to Railway**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway new
railway add
railway deploy
```

### **2. Deploy Frontend to GitHub Pages**
```bash
# Update package.json homepage
"homepage": "https://yourusername.github.io/automation-dashboard"

# Deploy
npm run deploy
```

### **3. Configure Production URLs**
Update environment variables:
- Frontend: Update `REACT_APP_API_URL` 
- Backend: Update CORS origins

## 👥 Team Members (Pre-configured)
- Nachiket (Developer)
- Bhagyashree (Developer)  
- Sonali (Developer)
- Alkesh (Developer)
- Onkar (Developer)
- Priyanka (Developer)

## 🔧 API Endpoints

### **Team Members**
- `GET /api/members` - Get all team members
- `POST /api/members` - Add new member

### **Daily Standup**
- `GET /api/standup` - Get standup entries
- `POST /api/standup` - Create standup entry
- `PUT /api/standup/:id` - Update standup entry

### **Runs Tracker**
- `GET /api/runs` - Get all runs
- `POST /api/runs` - Create new run

### **Automation Activities** 
- `GET /api/automation` - Get activities
- `POST /api/automation` - Create activity

### **Backlog Items**
- `GET /api/backlog` - Get backlog items
- `POST /api/backlog` - Create backlog item

## 🛡️ Security Features
- Helmet.js for security headers
- CORS configuration
- Rate limiting
- Input validation
- Environment variable protection

## 📱 Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Modern CSS Grid and Flexbox
- Accessible UI components

## 🤝 Contributing
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments
- React team for the amazing framework
- Railway for free hosting
- GitHub Pages for static site hosting
- MySQL community for the database

---

**Made with ❤️ by the Automation Team**

*For issues or feature requests, please open a GitHub issue.*