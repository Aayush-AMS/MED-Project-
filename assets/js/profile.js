import { showErrorMessage, showSuccessMessage } from './toast.js';

const profileStorageKey = 'medicare.profile-name.v1';

export function setupProfile() {
    const form = document.getElementById('profile-form');
    const nameInput = document.getElementById('profile-name');

    try {
        const savedName = window.localStorage.getItem(profileStorageKey);
        if (savedName) {
            nameInput.value = savedName;
            document.getElementById('profile-display-name').textContent = savedName;
            document.getElementById('user-name').textContent = savedName;
        }
    } catch {
        // The profile form still works for this session when storage is unavailable.
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const passwordFields = [...form.querySelectorAll('input[type="password"]')];
        if (passwordFields.some((field) => field.value.trim())) {
            showErrorMessage('Password changes are not connected in this demo.');
            return;
        }

        const name = nameInput.value.trim();
        if (!name) {
            showErrorMessage('Please enter a username.');
            return;
        }

        nameInput.value = name;
        document.getElementById('profile-display-name').textContent = name;
        document.getElementById('user-name').textContent = name;
        try {
            window.localStorage.setItem(profileStorageKey, name);
            showSuccessMessage('Profile updated.');
        } catch {
            showErrorMessage('The profile could not be saved in this browser.');
        }
    });
}
