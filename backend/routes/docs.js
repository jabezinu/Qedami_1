const express = require('express');
const { getDocuments, getDocument, createDocument, getForms, getForm } = require('../controllers/documentController');

const router = express.Router();

router.get('/documents', getDocuments);
router.get('/documents/:id', getDocument);
router.post('/documents', createDocument);

router.get('/forms', getForms);
router.get('/forms/:id', getForm);

module.exports = router;
