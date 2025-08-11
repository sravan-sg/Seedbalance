// routes/userRoute.js

const express = require('express');
const router = express.Router();
const userController = require('../controllers/usercontroller');

// Routes for each page
router.get('/', userController.getHomePage);


module.exports = router;
