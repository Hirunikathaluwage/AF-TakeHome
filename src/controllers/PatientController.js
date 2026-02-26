const PatientService = require('../services/PatientService');

class PatientController {
    createPatient(req, res) {
        try {
            const patient = PatientService.createPatient(req.body);
            res.status(201).json(patient);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    getPatient(req, res) {
        const patient = PatientService.getPatientById(req.params.id);
        if (!patient) return res.status(404).json({ error: 'Patient not found' });
        res.json(patient);
    }

    updateAddress(req, res) {
        try {
            const { address } = req.body;
            if (!address) return res.status(400).json({ error: 'Address is required' });

            const updatedPatient = PatientService.updateAddress(req.params.id, address);
            res.json(updatedPatient);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    updateAges(req, res) {
        try {
            const updatedPatients = PatientService.updateAllAges();
            res.json({ message: 'Ages updated successfully', count: updatedPatients.length });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = new PatientController();
