const express = require('express');
const router = express.Router();
const PatientController = require('../controllers/PatientController');
const { validatePatient } = require('../middleware/validator');

router.post('/', validatePatient, PatientController.createPatient);
router.get('/:id', PatientController.getPatient);
router.put('/:id/address', PatientController.updateAddress);
router.post('/update-ages', PatientController.updateAges);

module.exports = router;
