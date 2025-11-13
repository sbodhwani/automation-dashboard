const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// MySQL Connection (Railway compatible)
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Sonpari@221101',
  database: process.env.DB_NAME || 'automation_dashboard',
  port: process.env.DB_PORT || 3306,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://yourusername.github.io', 'https://your-custom-domain.com']
    : ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:8080', 'http://localhost:8081']
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    database: 'MySQL'
  });
});

// Routes

// Get all team members
app.get('/api/members', (req, res) => {
  const query = 'SELECT * FROM team_members ORDER BY name';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching members:', err);
      res.status(500).json({ error: 'Failed to fetch members' });
      return;
    }
    res.json(results);
  });
});

// Get standup entries for a specific date
app.get('/api/standup/:date', (req, res) => {
  const { date } = req.params;
  const query = `
    SELECT s.*, m.name as member_name 
    FROM standup_entries s 
    JOIN team_members m ON s.member_id = m.id 
    WHERE DATE(s.entry_date) = ? 
    ORDER BY m.name
  `;
  
  db.query(query, [date], (err, results) => {
    if (err) {
      console.error('Error fetching standup entries:', err);
      res.status(500).json({ error: 'Failed to fetch standup entries' });
      return;
    }
    res.json(results);
  });
});

// Create or update standup entry
app.post('/api/standup', (req, res) => {
  const { member_id, entry_date, planned_activity, actual_activity, planned_automation, actual_automation } = req.body;
  
  // First check if entry exists
  const checkQuery = 'SELECT id FROM standup_entries WHERE member_id = ? AND DATE(entry_date) = ?';
  
  db.query(checkQuery, [member_id, entry_date], (err, results) => {
    if (err) {
      console.error('Error checking existing entry:', err);
      res.status(500).json({ error: 'Failed to check existing entry' });
      return;
    }
    
    if (results.length > 0) {
      // Update existing entry
      const updateQuery = `
        UPDATE standup_entries 
        SET planned_activity = ?, actual_activity = ?, planned_automation = ?, actual_automation = ?
        WHERE id = ?
      `;
      
      db.query(updateQuery, [planned_activity, actual_activity, planned_automation, actual_automation, results[0].id], (err, result) => {
        if (err) {
          console.error('Error updating standup entry:', err);
          res.status(500).json({ error: 'Failed to update standup entry' });
          return;
        }
        res.json({ message: 'Standup entry updated successfully', id: results[0].id });
      });
    } else {
      // Create new entry
      const insertQuery = `
        INSERT INTO standup_entries (member_id, entry_date, planned_activity, actual_activity, planned_automation, actual_automation)
        VALUES (?, ?, ?, ?, ?, ?)
      `;
      
      db.query(insertQuery, [member_id, entry_date, planned_activity, actual_activity, planned_automation, actual_automation], (err, result) => {
        if (err) {
          console.error('Error creating standup entry:', err);
          res.status(500).json({ error: 'Failed to create standup entry' });
          return;
        }
        res.json({ message: 'Standup entry created successfully', id: result.insertId });
      });
    }
  });
});

// Get runs data
app.get('/api/runs', (req, res) => {
  const query = 'SELECT * FROM runs ORDER BY created_at DESC';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching runs:', err);
      res.status(500).json({ error: 'Failed to fetch runs' });
      return;
    }
    res.json(results);
  });
});

// Get automation activities
app.get('/api/automation-activities', (req, res) => {
  const query = 'SELECT * FROM automation_activities ORDER BY created_at DESC';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching automation activities:', err);
      res.status(500).json({ error: 'Failed to fetch automation activities' });
      return;
    }
    res.json(results);
  });
});

// Get backlog items
app.get('/api/backlog', (req, res) => {
  const query = 'SELECT * FROM backlog_items ORDER BY priority, created_at';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching backlog items:', err);
      res.status(500).json({ error: 'Failed to fetch backlog items' });
      return;
    }
    res.json(results);
  });
});

// Get SPRs
app.get('/api/sprs', (req, res) => {
  const query = 'SELECT * FROM sprs ORDER BY filed_date DESC, created_at DESC';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching SPRs:', err);
      res.status(500).json({ error: 'Failed to fetch SPRs' });
      return;
    }
    res.json(results);
  });
});

// Create SPR
app.post('/api/sprs', (req, res) => {
  const { 
    spr_id, title, description, release_version, priority, status, 
    filed_by, assigned_to, filed_date, component, environment,
    steps_to_reproduce, expected_result, actual_result 
  } = req.body;
  
  const query = `
    INSERT INTO sprs (spr_id, title, description, release_version, priority, status, filed_by, assigned_to, filed_date, component, environment, steps_to_reproduce, expected_result, actual_result)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  
  db.query(query, [spr_id, title, description, release_version, priority, status, filed_by, assigned_to, filed_date, component, environment, steps_to_reproduce, expected_result, actual_result], (err, result) => {
    if (err) {
      console.error('Error creating SPR:', err);
      res.status(500).json({ error: 'Failed to create SPR' });
      return;
    }
    res.json({ message: 'SPR created successfully', id: result.insertId });
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Automation Dashboard API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});