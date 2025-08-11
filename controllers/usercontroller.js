const mongoose = require('mongoose');
const User=require('../models/usermodels');
// controllers/usercontroller.js
const path = require('path');

exports.getHomePage = (req, res) => {
  res.render('user/index', { title: 'Home' });
};

