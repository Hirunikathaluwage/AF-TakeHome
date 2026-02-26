class Appointment {
    constructor(id, patientId, date, time, doctorName) {
        this.id = id;
        this.patientId = patientId;
        this.date = date; // Format: YYYY-MM-DD
        this.time = time; // Format: HH:mm
        this.doctorName = doctorName;
        this.status = 'SCHEDULED';
    }

    cancel() {
        this.status = 'CANCELLED';
    }
}

module.exports = Appointment;
