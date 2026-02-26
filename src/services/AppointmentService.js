const AppointmentRepository = require('../repositories/AppointmentRepository');
const Appointment = require('../models/Appointment');

class AppointmentService {
    /**
     * Requirement: Write a function to check the doctor’s availability.
     */
    checkDoctorAvailability(doctorName, date, time) {
        const existingAppointment = AppointmentRepository.findByDoctorAndDateTime(doctorName, date, time);
        return !existingAppointment; // Available if no scheduled appointment exists at that time
    }

    bookAppointment(patientId, date, time, doctorName) {
        const isAvailable = this.checkDoctorAvailability(doctorName, date, time);
        if (!isAvailable) {
            throw new Error(`Doctor ${doctorName} is not available at ${time} on ${date}`);
        }

        const newAppointment = new Appointment(null, patientId, date, time, doctorName);
        return AppointmentRepository.save(newAppointment);
    }

    /**
     * Requirement: Write a function to cancel appointment.
     */
    cancelAppointment(id) {
        const appointment = AppointmentRepository.findById(id);
        if (!appointment) {
            throw new Error('Appointment not found');
        }

        // Instead of deleting, we change status to follow better data practices, 
        // but can be deleted if strictly required. 
        return AppointmentRepository.update(id, { status: 'CANCELLED' });
    }

    getAllAppointments() {
        return AppointmentRepository.findAll();
    }
}

module.exports = new AppointmentService();
