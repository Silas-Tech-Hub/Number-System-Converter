// Function to handle the number conversion logic
function convertNumber() {
    const inputValue = document.getElementById('inputValue').value.trim();
    const fromBase = parseInt(document.getElementById('fromBase').value);
    const toBase = parseInt(document.getElementById('toBase').value);
    const resultValueField = document.getElementById('resultValue');
    const errorMessageField = document.getElementById('errorMessage');

    // Clear previous results and errors
    resultValueField.value = '';
    errorMessageField.textContent = '';

    // Check if the input is empty
    if (!inputValue) {
        return; // Do nothing if input is empty
    }

    try {
        // Step 1: Convert the input number string (in 'fromBase') to a Decimal integer
        // BigInt is used to handle potentially large numbers without precision loss
        const decimalValue = BigInt(inputValue, fromBase);

        // Step 2: Convert the Decimal BigInt to the target base string
        let result = decimalValue.toString(toBase);

        // For Hexadecimal output, ensure it's uppercase for convention
        if (toBase === 16) {
            result = result.toUpperCase();
        }

        // Display the result
        resultValueField.value = result;

    } catch (error) {
        // Handle invalid input (e.g., entering 'A' in Binary base)
        errorMessageField.textContent = '⚠️ Invalid number for the selected source base.';
        console.error('Conversion Error:', error);
    }
}

// Get the elements involved in triggering the conversion
const inputValue = document.getElementById('inputValue');
const fromBase = document.getElementById('fromBase');
const toBase = document.getElementById('toBase');

// Add event listeners for automation: convert when input or base selection changes
inputValue.addEventListener('input', convertNumber);
fromBase.addEventListener('change', convertNumber);
toBase.addEventListener('change', convertNumber);

// Initial conversion on page load (if there's a default value)
convertNumber();