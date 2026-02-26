const validatePatient = (req, res, next) => {
    const { name, nic, birthDate, address } = req.body;

    if (!name || typeof name !== 'string' || name.trim().length === 0) {
        return res.status(400).json({ error: 'Valid name is required' });
    }

    if (!nic || typeof nic !== 'string' || nic.trim().length === 0) {
        return res.status(400).json({ error: 'NIC is required' });
    }

    if (!birthDate || isNaN(Date.parse(birthDate))) {
        return res.status(400).json({ error: 'Valid birthDate is required (YYYY-MM-DD)' });
    }

    if (!address || typeof address !== 'string' || address.trim().length === 0) {
        return res.status(400).json({ error: 'Valid address is required' });
    }

    next();
};

const validateAppointment = (req, res, next) => {
    const { patientId, date, time, doctorName } = req.body;

    if (!patientId) {
        return res.status(400).json({ error: 'patientId is required' });
    }

    if (!date || isNaN(Date.parse(date))) {
        return res.status(400).json({ error: 'Valid date is required (YYYY-MM-DD)' });
    }

    if (!time || !/^([01]\d|2[0-3]):?([0-5]\d)$/.test(time)) {
        return res.status(400).json({ error: 'Valid time is required (HH:mm)' });
    }

    if (!doctorName || typeof doctorName !== 'string' || doctorName.trim().length === 0) {
        return res.status(400).json({ error: 'doctorName is required' });
    }

    next();
};

module.exports = {
    validatePatient,
    validateAppointment
};
