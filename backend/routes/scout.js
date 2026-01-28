const express = require('express');
const { search, getSuggestions, getCategories } = require('../controllers/scoutController');

const router = express.Router();

router.get('/search', search);
router.get('/suggestions', getSuggestions);
router.get('/categories', getCategories);

module.exports = router;
