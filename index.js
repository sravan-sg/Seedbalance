const express = require('express');
const app = express();
const path = require('path');

// Import user routes
const userRoutes = require('./routes/userRoute');

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static('assets'));

// Use user routes
app.use('/', userRoutes);

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
