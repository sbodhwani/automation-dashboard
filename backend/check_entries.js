const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'automation_dashboard'
});

console.log('Checking database entries...\n');

// Get today's and yesterday's dates
const today = new Date().toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 24*60*60*1000).toISOString().split('T')[0];

console.log('Today:', today);
console.log('Yesterday:', yesterday);
console.log('\n=== ALL ENTRIES ===');

db.query(`
  SELECT s.id, s.member_id, m.name as member_name, 
         DATE(s.entry_date) as date, s.entry_date,
         s.planned_activity, s.actual_activity, 
         s.planned_automation, s.actual_automation
  FROM standup_entries s 
  JOIN team_members m ON s.member_id = m.id 
  ORDER BY s.entry_date DESC, m.name
`, (err, results) => {
  if (err) {
    console.error('Error:', err);
  } else {
    console.table(results);
    
    // Check for duplicates
    console.log('\n=== CHECKING FOR DUPLICATES ===');
    db.query(`
      SELECT member_id, DATE(entry_date) as date, COUNT(*) as count 
      FROM standup_entries 
      GROUP BY member_id, DATE(entry_date) 
      HAVING count > 1
    `, (err, duplicates) => {
      if (err) {
        console.error('Error checking duplicates:', err);
      } else {
        if (duplicates.length > 0) {
          console.log('Found duplicates:');
          console.table(duplicates);
        } else {
          console.log('No duplicates found.');
        }
      }
      
      // Check team members
      console.log('\n=== TEAM MEMBERS ===');
      db.query('SELECT * FROM team_members ORDER BY name', (err, members) => {
        if (err) {
          console.error('Error fetching members:', err);
        } else {
          console.table(members);
        }
        db.end();
      });
    });
  }
});