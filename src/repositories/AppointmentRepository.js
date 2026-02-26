class AppointmentRepository {
    constructor() {
        this.appointments = new Map();
        this.nextId = 1;
    }

    save(appointmentData) {
        const id = appointmentData.id || this.nextId++;
        const appointment = { ...appointmentData, id };
        this.appointments.set(id, appointment);
        return appointment;
    }

    findById(id) {
        return this.appointments.get(Number(id));
    }

    findAll() {
        return Array.from(this.appointments.values());
    }

    findByDoctorAndDateTime(doctorName, date, time) {
        return this.findAll().find(app =>
            app.doctorName === doctorName &&
            app.date === date &&
            app.time === time &&
            app.status === 'SCHEDULED'
        );
    }

    delete(id) {
        return this.appointments.delete(Number(id));
    }

    update(id, updatedData) {
        const appointment = this.findById(id);
        if (!appointment) return null;
        const updatedAppointment = { ...appointment, ...updatedData };
        this.appointments.set(Number(id), updatedAppointment);
        return updatedAppointment;
    }
}

module.exports = new AppointmentRepository();
