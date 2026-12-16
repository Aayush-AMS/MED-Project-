function showMessage(message, type) {
    const isSuccess = type === 'success';
    const toast = document.createElement('div');
    toast.className = 'fixed top-4 right-4 ' + (isSuccess ? 'bg-green-500' : 'bg-red-500') + ' text-white px-6 py-3 rounded-lg shadow-lg z-50 notification-enter';

    const icon = document.createElement('i');
    icon.className = isSuccess ? 'fas fa-check mr-2' : 'fas fa-exclamation-triangle mr-2';
    icon.setAttribute('aria-hidden', 'true');
    toast.append(icon, document.createTextNode(message));
    document.body.append(toast);

    window.setTimeout(() => toast.remove(), 3000);
}

export function showSuccessMessage(message) {
    showMessage(message, 'success');
}

export function showErrorMessage(message) {
    showMessage(message, 'error');
}
