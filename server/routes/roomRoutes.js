const express = require('express');
const router = express.Router();
const {
  getAllRooms,
  checkAvailability,
  createRoom,
  updateRoom,
} = require('../controllers/roomController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getAllRooms);
router.get('/available', checkAvailability);
router.post('/', protect, upload.array('images', 6), createRoom);
router.put('/:id', protect, upload.array('images', 6), updateRoom);

module.exports = router;