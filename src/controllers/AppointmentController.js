const AppointmentService = require('../services/AppointmentService');

class AppointmentController {
    checkAvailability(req, res) {
        const { doctorName, date, time } = req.query;
        if (!doctorName || !date || !time) {
            return res.status(400).json({ error: 'Missing query parameters: doctorName, date, or time' });
        }

        const isAvailable = AppointmentService.checkDoctorAvailability(doctorName, date, time);
        res.json({ available: isAvailable });
    }

    bookAppointment(req, res) {
        try {
            const { patientId, date, time, doctorName } = req.body;
            const appointment = AppointmentService.bookAppointment(patientId, date, time, doctorName);
            res.status(201).json(appointment);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    cancelAppointment(req, res) {
        try {
            const appointment = AppointmentService.cancelAppointment(req.params.id);
            res.json({ message: 'Appointment cancelled successfully', appointment });
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }

    listAppointments(req, res) {
        const appointments = AppointmentService.getAllAppointments();
        res.json(appointments);
    }
}

module.exports = new AppointmentController();
