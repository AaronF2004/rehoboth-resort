const express = require('express');
const router = express.Router();
const { holdInventory, createBooking, getBookingByCode, cancelBookingByGuest } = require('../controllers/bookingController');

router.post('/hold', holdInventory);
router.post('/', createBooking);
router.get('/:code', getBookingByCode);
router.post('/cancel', cancelBookingByGuest);

module.exports = router;