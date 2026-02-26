const express = require('express');
const router = express.Router();

// @route   GET api/roles
// @desc    Test route
// @access  Public
router.get('/', (req, res) => res.send('Roles route'));

module.exports = router;
