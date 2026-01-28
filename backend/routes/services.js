const express = require('express');
const {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
  getServiceDocuments
} = require('../controllers/serviceController');

const router = express.Router();

router.route('/')
  .get(getServices)
  .post(createService);

router.route('/:id')
  .get(getService)
  .put(updateService)
  .delete(deleteService);

router.get('/:id/documents', getServiceDocuments);

module.exports = router;
