const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/rbacMiddleware');
const {
  getDashboardOverview,
  createWalkInBooking,
  updateBookingStatus,
  blockDates,
  removeBlock,
  addSeasonalRate,
} = require('../controllers/adminController');

router.use(protect, authorizeRoles('owner', 'manager', 'frontdesk'));

router.get('/overview', getDashboardOverview);
router.post('/walk-in', createWalkInBooking);
router.patch('/bookings/:id', updateBookingStatus);
router.post('/block-dates', blockDates);
router.delete('/block-dates/:id', removeBlock);
router.post('/seasonal-rates', addSeasonalRate);

module.exports = router;