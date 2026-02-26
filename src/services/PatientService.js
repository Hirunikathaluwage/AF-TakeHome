const PatientRepository = require('../repositories/PatientRepository');
const Patient = require('../models/Patient');

class PatientService {
    createPatient(data) {
        const { name, nic, birthDate, address, caseHistory } = data;
        const newPatient = new Patient(null, name, nic, birthDate, address, caseHistory);
        return PatientRepository.save(newPatient);
    }

    getPatientById(id) {
        return PatientRepository.findById(id);
    }

    /**
     * Requirement: Write a function to update the age automatically every year.
     * In a real system, age is derived from birthDate. 
     * This function recalculates the age for all patients.
     */
    updateAllAges() {
        const patients = PatientRepository.findAll();
        const updatedPatients = patients.map(pData => {
            // Re-instantiate to use model logic
            const patient = new Patient(pData.id, pData.name, pData.nic, pData.birthDate, pData.address, pData.caseHistory);
            patient.updateAgeManually();
            return PatientRepository.update(patient.id, { age: patient.age });
        });
        return updatedPatients;
    }

    /**
     * Requirement: Write a function to handle address change request.
     */
    updateAddress(id, newAddress) {
        const pData = PatientRepository.findById(id);
        if (!pData) throw new Error('Patient not found');

        const patient = new Patient(pData.id, pData.name, pData.nic, pData.birthDate, pData.address, pData.caseHistory);
        patient.updateAddress(newAddress);
        return PatientRepository.update(id, { address: patient.address });
    }
}

module.exports = new PatientService();
