const express = require('express');
const {
  getOffices,
  getOffice,
  createOffice,
  updateOffice,
  deleteOffice
} = require('../controllers/officeController');

const router = express.Router();

router.route('/')
  .get(getOffices)
  .post(createOffice);

router.route('/:id')
  .get(getOffice)
  .put(updateOffice)
  .delete(deleteOffice);

module.exports = router;
