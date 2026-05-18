const express = require('express');
const router = express.Router();
const tripController = require('../controllers/tripController');
const { protect, isAdmin } = require('../middleware/auth');

router.get('/', tripController.getAllHotels);
router.get('/search', tripController.searchHotels);
router.get('/:id', tripController.getHotelById);

// Admin Specific Routes
router.post('/', protect, isAdmin, tripController.createHotel);
router.delete('/:id', protect, isAdmin, tripController.deleteHotel);

module.exports = router;
