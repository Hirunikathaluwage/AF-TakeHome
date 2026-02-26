const app = require('./src/app');
const PatientService = require('./src/services/PatientService');

const PORT = process.env.PORT || 3000;

// Requirement: Update the age automatically every year (Simulated with a daily interval check)
const ONE_DAY_MS = 24 * 60 * 60 * 1000;
setInterval(() => {
    console.log('Running scheduled age update...');
    PatientService.updateAllAges();
}, ONE_DAY_MS);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
