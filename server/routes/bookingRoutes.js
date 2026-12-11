const express = require('express');
const router = express.Router();
const {
  holdInventory,
  releaseHold,
  createBooking,
  getBookingByCode,
  cancelBookingByGuest,
} = require('../controllers/bookingController');

router.post('/hold', holdInventory);
router.post('/release-hold', releaseHold);
router.post('/cancel', cancelBookingByGuest);
router.post('/', createBooking);
router.get('/:code', getBookingByCode);

module.exports = router;