const express = require('express');
const router = express.Router();
const { getAllRooms, checkAvailability, updateRoom } = require('../controllers/roomController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getAllRooms);
router.get('/available', checkAvailability);
router.put('/:id', protect, upload.array('images', 6), updateRoom);

module.exports = router;