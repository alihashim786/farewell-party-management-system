const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

// MySQL connection
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Mysqlworkbench512',
  database: 'project'
});

// Connect to MySQL
connection.connect(err => {
  if (err) {
    console.error('Error connecting to database: ' + err.stack);
    return;
  }
  console.log('Connected to database.');
});

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Route for serving the login HTML file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login1.html'));
});

// Route for handling login requests
app.post('/', (req, res) => {
  const { email, password } = req.body;

  // Query the database to check if the user exists
  const query = 'SELECT * FROM student WHERE email = ? AND password = ?';
  connection.query(query, [email, password], (err, results) => {
    if (err) {
      console.error('Error executing query: ' + err.stack);
      return res.status(500).send('Error logging in.');
    }

    // If user exists, redirect to the homepage
    if (results.length > 0) {
      res.redirect('/homepage');
    } else {
      res.cookie('invalid_pass', true);
      // Redirect to homepage after signup
      res.redirect('/');
    }
  });
});

// Route to serve signup page
app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'signup.html'));
});

const validator = require('validator'); // For input validation

app.post('/signup', (req, res) => {
  const { name, username, email, contact, password, confirm_password } = req.body;

  // Check if all required fields are present and not empty
  if (!username || !email || !contact || !password || !confirm_password || !name) {
    return res.status(400).send('All fields are required.');
  }

  // Check if email is in a valid format
  if (!validator.isEmail(email)) {
    return res.status(400).send('Invalid email format.');
  }

  // Check if contact number is in a valid format
  if (!validator.isMobilePhone(contact, 'any', { strictMode: false })) {
    return res.status(400).send('Invalid contact number format.');
  }

  // Check if passwords match
  if (password !== confirm_password) {
    return res.status(400).send('Passwords do not match.');
  }

  // Check password strength (e.g., minimum length)
  if (password.length < 8) {
    return res.status(400).send('Password must be at least 8 characters long.');
  }

  // Hash the password before storing it in the database (not implemented here)

  // Insert new user into the database
  const query = 'INSERT INTO Student (Name, Username, Email, Phone, Password, Role) VALUES (?,?,?,?,?,"student")';
  connection.query(query, [name, username, email, contact, password, 'Student'], (err, results) => {

    if (err) {
      console.error('Error executing query: ' + err.stack);
      return res.status(500).send('Error signing up.');
    }
    // Set a cookie to indicate successful signup
    res.cookie('signup_success', true);
    // Redirect to homepage after signup
    res.redirect('/');
  });
});




// Route to serve homepage
app.get('/homepage', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'homepage.html'));
});


// Route to serve task page
app.get('/task', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'tasks.html'));
});

// Route to handle task creation
app.post('/createTask', (req, res) => {
  const { description, status, managerId } = req.body;

 
 
      const insertTaskQuery = 'INSERT INTO Task (Description, Status, ManagerID) VALUES (?, ?,1)';
      connection.query(insertTaskQuery, [description, status, managerId], (err, taskResults) => {
        if (err) {
          console.error('Error creating task:', err);
          return res.status(500).send('Error creating task.');
        }
        console.log('Task created successfully:', taskResults);
        res.json({ success: true });
      });

   
  });   





// Route to handle task assignment
app.post('/assignTask', (req, res) => {
  const { teamMemberId, taskId, managerIdAssign } = req.body;

  const query = 'UPDATE Task SET TeamMemberID = ? WHERE TaskID = ?';
  connection.query(query, [teamMemberId, taskId], (err, results) => {
    if (err) {
      console.error('Error executing query: ' + err.stack);
      return res.status(500).send('Error assigning task.');
    }
    res.json({ success: true });
  });
});

// Route to handle checking task progress
app.post('/checkProgress', (req, res) => {
  const { taskIdCheck } = req.body;

  const query = 'SELECT * FROM Task WHERE TaskID = ?';
  connection.query(query, [taskIdCheck], (err, results) => {
    if (err) {
      console.error('Error executing query: ' + err.stack);
      return res.status(500).send('Error checking progress.');
    }
    res.json(results);
  });
});


// Start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log('Server is running on port ${PORT}');
});







