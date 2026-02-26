class PatientRepository {
    constructor() {
        this.patients = new Map();
        this.nextId = 1;
    }

    save(patientData) {
        const id = patientData.id || this.nextId++;
        const patient = { ...patientData, id };
        this.patients.set(id, patient);
        return patient;
    }

    findById(id) {
        return this.patients.get(Number(id));
    }

    findAll() {
        return Array.from(this.patients.values());
    }

    update(id, updatedData) {
        const patient = this.findById(id);
        if (!patient) return null;
        const updatedPatient = { ...patient, ...updatedData };
        this.patients.set(Number(id), updatedPatient);
        return updatedPatient;
    }
}

// Singleton for in-memory storage
module.exports = new PatientRepository();
