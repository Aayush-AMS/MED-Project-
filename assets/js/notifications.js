import { showSuccessMessage } from './toast.js';

function switchNotificationTab(tab) {
    const unreadTab = document.getElementById('unread-tab');
    const readTab = document.getElementById('read-tab');
    const unreadSection = document.getElementById('unread-notifications');
    const readSection = document.getElementById('read-notifications');
    const isUnread = tab === 'unread';

    (isUnread ? unreadTab : readTab).classList.add('bg-white', 'text-blue-600', 'shadow-sm');
    (isUnread ? unreadTab : readTab).classList.remove('text-gray-600');
    (isUnread ? readTab : unreadTab).classList.remove('bg-white', 'text-blue-600', 'shadow-sm');
    (isUnread ? readTab : unreadTab).classList.add('text-gray-600');
    unreadSection.classList.toggle('hidden', !isUnread);
    readSection.classList.toggle('hidden', isUnread);
}

function createReadNotification(title, description, time) {
    const notification = document.createElement('div');
    notification.className = 'p-4 border-b border-gray-100 opacity-60';

    const layout = document.createElement('div');
    layout.className = 'flex items-start justify-between';
    const content = document.createElement('div');
    content.className = 'flex-1';

    const heading = document.createElement('h4');
    heading.className = 'font-medium text-gray-800';
    heading.textContent = title;
    const message = document.createElement('p');
    message.className = 'text-sm text-gray-600 mt-1';
    message.textContent = description;
    const timestamp = document.createElement('p');
    timestamp.className = 'text-xs text-gray-500 mt-2';
    timestamp.textContent = time;

    const status = document.createElement('div');
    status.className = 'text-green-600';
    const icon = document.createElement('i');
    icon.className = 'fas fa-check-circle';
    icon.setAttribute('aria-hidden', 'true');
    status.append(icon);

    content.append(heading, message, timestamp);
    layout.append(content, status);
    notification.append(layout);
    return notification;
}

function markAsRead(button) {
    const notification = button.closest('.p-4');
    if (!notification) return;

    const title = notification.querySelector('h4')?.textContent ?? '';
    const description = notification.querySelector('.text-sm')?.textContent ?? '';
    const time = notification.querySelector('.text-xs')?.textContent ?? '';
    notification.remove();

    const readSection = document.getElementById('read-notifications');
    readSection.querySelector('.p-6.text-center')?.remove();
    readSection.append(createReadNotification(title, description, time));

    const count = document.getElementById('notification-count');
    const currentCount = Number.parseInt(count.textContent, 10) || 0;
    if (currentCount > 0) {
        count.textContent = String(currentCount - 1);
        if (currentCount - 1 === 0) count.style.display = 'none';
    }

    showSuccessMessage('Notification marked as read');
}

export function setupNotifications() {
    document.getElementById('notification-toggle').addEventListener('click', () => {
        document.getElementById('notification-panel').classList.toggle('hidden');
    });

    document.getElementById('close-notifications').addEventListener('click', () => {
        document.getElementById('notification-panel').classList.add('hidden');
    });

    document.getElementById('unread-tab').addEventListener('click', () => switchNotificationTab('unread'));
    document.getElementById('read-tab').addEventListener('click', () => switchNotificationTab('read'));
    document.getElementById('unread-notifications').addEventListener('click', (event) => {
        const button = event.target.closest('[data-mark-read]');
        if (button) markAsRead(button);
    });
}
