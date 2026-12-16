const pageTitles = {
    dashboard: 'Home',
    medicines: 'Medicine List',
    'add-medicine': 'Add Medicine',
    profile: 'Profile'
};

export function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const targetPage = link.getAttribute('data-page');
            if (!targetPage) return;

            navLinks.forEach((navLink) => {
                navLink.classList.remove('bg-blue-50', 'text-blue-600', 'font-medium');
                navLink.classList.add('text-gray-600');
            });
            link.classList.add('bg-blue-50', 'text-blue-600', 'font-medium');
            link.classList.remove('text-gray-600');

            document.querySelectorAll('.page-content').forEach((page) => page.classList.add('hidden'));
            document.getElementById(targetPage + '-page').classList.remove('hidden');
            document.getElementById('page-title').textContent = pageTitles[targetPage] || 'Home';
        });
    });

    document.getElementById('add-medicine-btn').addEventListener('click', () => {
        document.querySelector('[data-page="add-medicine"]').click();
    });

    let isDarkMode = false;
    document.getElementById('dark-mode-toggle').addEventListener('click', () => {
        isDarkMode = !isDarkMode;
        const toggle = document.getElementById('dark-mode-toggle');
        const body = document.body;

        toggle.classList.toggle('active', isDarkMode);
        body.classList.toggle('dark', isDarkMode);
        body.style.background = isDarkMode
            ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)'
            : 'linear-gradient(135deg, #dbeafe 0%, #a7f3d0 50%, #a5f3fc 100%)';
    });
}
