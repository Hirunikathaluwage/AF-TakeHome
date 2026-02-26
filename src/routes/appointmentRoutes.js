const express = require('express');
const router = express.Router();
const AppointmentController = require('../controllers/AppointmentController');
const { validateAppointment } = require('../middleware/validator');

router.get('/availability', AppointmentController.checkAvailability);
router.post('/', validateAppointment, AppointmentController.bookAppointment);
router.delete('/:id', AppointmentController.cancelAppointment);
router.get('/', AppointmentController.listAppointments);

module.exports = router;
