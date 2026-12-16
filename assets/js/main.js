import { setupAuth, showLoginPage } from './auth.js';
import { setupNavigation } from './navigation.js';
import { setupNotifications } from './notifications.js';
import { setupMedicineForm } from './medicines.js';
import { setupProfile } from './profile.js';

const projectRoot = new URL('../../', import.meta.url);

async function loadPartial(relativePath) {
    const response = await fetch(new URL(relativePath, projectRoot));
    if (!response.ok) {
        throw new Error('Could not load ' + relativePath + ' (' + response.status + ').');
    }
    return response.text();
}

async function mountApplication() {
    const [login, signup, appShell] = await Promise.all([
        loadPartial('partials/login.html'),
        loadPartial('partials/signup.html'),
        loadPartial('partials/app-shell.html')
    ]);

    document.getElementById('login-mount').innerHTML = login;
    document.getElementById('signup-mount').innerHTML = signup;
    document.getElementById('app-mount').innerHTML = appShell;

    const pages = await Promise.all([
        'dashboard',
        'medicines',
        'add-medicine',
        'profile'
    ].map((page) => loadPartial('partials/pages/' + page + '.html')));
    document.getElementById('page-content-mount').innerHTML = pages.join('');

    showLoginPage();
    setupAuth();
    setupNavigation();
    setupNotifications();
    setupMedicineForm();
    setupProfile();
}

mountApplication().catch((error) => {
    console.error('MediCare could not start:', error);
    const message = document.createElement('p');
    message.className = 'm-6 rounded-lg bg-red-50 p-4 text-red-700';
    message.textContent = 'MediCare could not load its page modules. Serve the project over HTTP and reload.';
    document.body.replaceChildren(message);
});
