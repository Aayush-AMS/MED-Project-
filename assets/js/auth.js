import { showErrorMessage, showSuccessMessage } from './toast.js';

export function showLoginPage() {
    document.getElementById('login-page').classList.remove('hidden');
    document.getElementById('signup-page').classList.add('hidden');
    document.getElementById('main-app').classList.add('hidden');
}

export function showSignupPage() {
    document.getElementById('login-page').classList.add('hidden');
    document.getElementById('signup-page').classList.remove('hidden');
    document.getElementById('main-app').classList.add('hidden');
}

function showMainApp() {
    document.getElementById('login-page').classList.add('hidden');
    document.getElementById('signup-page').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
}

export function setupAuth() {
    document.getElementById('login-form').addEventListener('submit', (event) => {
        event.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        if (email === 'demo@medicare.com' && password === 'password') {
            showMainApp();
            showSuccessMessage('Login successful!');
        } else {
            showErrorMessage('Invalid credentials. Try demo@medicare.com / password');
        }
    });

    document.getElementById('signup-form').addEventListener('submit', (event) => {
        event.preventDefault();
        showSuccessMessage('Account created! Please login.');
        showLoginPage();
    });

    document.getElementById('show-signup').addEventListener('click', showSignupPage);
    document.getElementById('show-login').addEventListener('click', showLoginPage);
    document.getElementById('logout-btn').addEventListener('click', () => {
        showSuccessMessage('Logged out successfully!');
        showLoginPage();
    });
}
