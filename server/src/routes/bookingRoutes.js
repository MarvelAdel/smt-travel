const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { protect, isAdmin } = require('../middleware/auth');

router.post('/', protect, bookingController.createBooking);
router.get('/my-bookings', protect, bookingController.getMyBookings);
router.post('/:id/cancel', protect, bookingController.cancelBooking);

// Admin Specific Routes
router.get('/admin', protect, isAdmin, bookingController.adminGetBookings);
router.put('/admin/:id/status', protect, isAdmin, bookingController.adminUpdateStatus);

module.exports = router;
