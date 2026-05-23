// Get DOM elements
const temperatureInput = document.getElementById('temperature-input');
const fromUnitRadios = document.querySelectorAll('input[name="from-unit"]');
const toUnitCheckboxes = document.querySelectorAll('input[name="to-unit"]');
const convertBtn = document.getElementById('convert-btn');
const resetBtn = document.getElementById('reset-btn');
const resultsContainer = document.getElementById('results-container');
const inputError = document.getElementById('input-error');

// Conversion functions
const conversions = {
    // Convert to Celsius
    celsiusToCelsius: (temp) => temp,
    fahrenheitToCelsius: (temp) => (temp - 32) * 5 / 9,
    kelvinToCelsius: (temp) => temp - 273.15,

    // Convert to Fahrenheit
    celsiusToFahrenheit: (temp) => (temp * 9 / 5) + 32,
    fahrenheitToFahrenheit: (temp) => temp,
    kelvinToFahrenheit: (temp) => (temp - 273.15) * 9 / 5 + 32,

    // Convert to Kelvin
    celsiusToKelvin: (temp) => temp + 273.15,
    fahrenheitToKelvin: (temp) => (temp - 32) * 5 / 9 + 273.15,
    kelvinToKelvin: (temp) => temp
};

// Unit symbols
const unitSymbols = {
    celsius: '°C',
    fahrenheit: '°F',
    kelvin: 'K'
};

// Validate input
function validateInput(value) {
    if (value === '' || value === null) {
        inputError.textContent = 'Please enter a temperature value';
        return false;
    }

    const numValue = parseFloat(value);
    if (isNaN(numValue)) {
        inputError.textContent = 'Please enter a valid number';
        return false;
    }

    inputError.textContent = '';
    return true;
}

// Get selected units
function getFromUnit() {
    return document.querySelector('input[name="from-unit"]:checked').value;
}

function getToUnits() {
    return Array.from(toUnitCheckboxes)
        .filter(checkbox => checkbox.checked)
        .map(checkbox => checkbox.value);
}

// Format temperature value
function formatTemperature(value) {
    // Round to 2 decimal places
    return parseFloat(value.toFixed(2));
}

// Perform conversion
function convertTemperature() {
    // Clear error message
    inputError.textContent = '';

    // Validate input
    if (!validateInput(temperatureInput.value)) {
        resultsContainer.innerHTML = '<p class="no-results">Please enter a valid temperature value</p>';
        return;
    }

    const temperature = parseFloat(temperatureInput.value);
    const fromUnit = getFromUnit();
    const toUnits = getToUnits();

    // Check if at least one target unit is selected
    if (toUnits.length === 0) {
        resultsContainer.innerHTML = '<p class="no-results">Please select at least one target unit</p>';
        return;
    }

    // Clear previous results
    resultsContainer.innerHTML = '';

    // Perform conversions
    toUnits.forEach(toUnit => {
        const conversionKey = `${fromUnit}To${toUnit.charAt(0).toUpperCase() + toUnit.slice(1)}`;
        const convertedTemp = conversions[conversionKey](temperature);
        const formattedTemp = formatTemperature(convertedTemp);

        // Create result item
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';
        resultItem.innerHTML = `
            <div class="result-from">${temperature}${unitSymbols[fromUnit]} converts to:</div>
            <div class="result-value">
                ${formattedTemp}
                <span class="result-unit">${unitSymbols[toUnit]}</span>
            </div>
        `;

        resultsContainer.appendChild(resultItem);
    });
}

// Reset form
function resetForm() {
    temperatureInput.value = '';
    inputError.textContent = '';
    resultsContainer.innerHTML = '<p class="no-results">Enter a temperature and click Convert to see results</p>';
    
    // Reset to default values
    document.getElementById('celsius').checked = true;
    document.getElementById('to-celsius').checked = true;
    document.getElementById('to-fahrenheit').checked = false;
    document.getElementById('to-kelvin').checked = false;
}

// Event listeners
convertBtn.addEventListener('click', convertTemperature);
resetBtn.addEventListener('click', resetForm);

// Allow conversion on Enter key
temperatureInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        convertTemperature();
    }
});

// Real-time validation
temperatureInput.addEventListener('input', () => {
    if (temperatureInput.value !== '') {
        validateInput(temperatureInput.value);
    }
});