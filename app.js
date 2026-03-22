// Constants
const FIXED_DISTANCE = 100; // km
const BASELINE_SPEED = 150; // mph

// Initialize gauges
const speedometer = new Gauge('speedometer', 0, 120, 'mph');
const paceometer = new Gauge('paceometer', 0, 120, 'min');
const mrimeter = new Gauge('mrimeter', 0, 50, 'per day');
const cancerometer = new Gauge('cancerometer', 0, 10, 'per day');

// Get DOM elements
const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');
const mriSlider = document.getElementById('mriSlider');
const mriValue = document.getElementById('mriValue');

// Speed-related elements
const baselineTime = document.getElementById('baselineTime');
const currentTime = document.getElementById('currentTime');
const timeSaved = document.getElementById('timeSaved');

// MRI-related elements
const tumorsDetected = document.getElementById('tumorsDetected');
const detectionRate = document.getElementById('detectionRate');

// Helper functions
function metersPerHourToKmH(mph) {
    return mph * 1.60934;
}

function calculateTime(distanceKm, speedMph) {
    const speedKmH = metersPerHourToKmH(speedMph);
    if (speedKmH === 0) return Infinity;
    return distanceKm / speedKmH; // Returns hours
}

function formatTime(hours) {
    if (hours === Infinity) return '∞';
    const mins = Math.round(hours * 60);
    if (mins < 60) return `${mins} min`;
    return `${(hours).toFixed(2)} hrs`;
}

function updateSpeedMetrics(speed) {
    speedometer.setValue(speed);
    speedValue.textContent = speed;

    // Calculate baseline time
    const baselineTimeHours = calculateTime(FIXED_DISTANCE, BASELINE_SPEED);
    baselineTime.textContent = formatTime(baselineTimeHours);

    // Calculate current time
    const currentTimeHours = calculateTime(FIXED_DISTANCE, speed);
    currentTime.textContent = formatTime(currentTimeHours);

    // Calculate time saved
    const timeSavedHours = baselineTimeHours - currentTimeHours;
    const timeSavedMinutes = timeSavedHours * 60;

    if (timeSavedMinutes > 0) {
        timeSaved.textContent = `${timeSavedMinutes.toFixed(1)} min`;
    } else {
        timeSaved.textContent = '0 min (slower than baseline)';
    }

    // Update paceometer gauge (show time saved as percentage of baseline time, max at 120 min saved)
    const paceometerValue = Math.min((timeSavedMinutes / 120) * 120, 120);
    paceometer.setValue(paceometerValue);
}

function updateMRIMetrics(mriCount) {
    mrimeter.setValue(mriCount);
    mriValue.textContent = mriCount;

    // Calculate tumors detected
    // Assume 15% detection rate (typical for brain MRI screening)
    const detectionRatePercent = 15;
    const tumorsPerDay = (mriCount * detectionRatePercent) / 100;

    tumorsDetected.textContent = tumorsPerDay.toFixed(1);
    detectionRate.textContent = `${detectionRatePercent}%`;

    // Update cancer-ometer gauge (max 10 tumors per day)
    cancerometer.setValue(Math.min(tumorsPerDay, 10));
}

// Event listeners
speedSlider.addEventListener('input', (e) => {
    const speed = parseFloat(e.target.value);
    updateSpeedMetrics(speed);
});

mriSlider.addEventListener('input', (e) => {
    const mriCount = parseFloat(e.target.value);
    updateMRIMetrics(mriCount);
});

// Initialize
speedometer.draw();
paceometer.draw();
mrimeter.draw();
cancerometer.draw();

updateSpeedMetrics(parseFloat(speedSlider.value));
updateMRIMetrics(parseFloat(mriSlider.value));
