import { showErrorMessage, showSuccessMessage } from './toast.js';

export function setupMedicineForm() {
    document.getElementById('medicine-form').addEventListener('submit', (event) => {
        event.preventDefault();
        const selectedTimings = [...document.querySelectorAll('input[name="timing"]:checked')]
            .map((checkbox) => checkbox.value);

        if (selectedTimings.length === 0) {
            showErrorMessage('Please select at least one timing option');
            return;
        }

        showSuccessMessage('Medicine added with timing: ' + selectedTimings.join(', '));
        document.getElementById('medicine-form').reset();
    });
}
