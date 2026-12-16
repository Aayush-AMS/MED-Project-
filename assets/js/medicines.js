import { showErrorMessage, showSuccessMessage } from './toast.js';

const storageKey = 'medicare.medicines.v1';
let medicines = [];
let listCardTemplate;
let dashboardCardTemplate;
let editingMedicineId = null;

function readDetail(card, iconClass) {
    const icon = card.querySelector('i.' + iconClass);
    return icon?.parentElement?.querySelector('span')?.textContent.trim() ?? '';
}

function dateToInputValue(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

function readSeedMedicines() {
    const cards = [...document.querySelectorAll('#all-medicines-list > .card-hover')];
    const dashboardCards = [...document.querySelectorAll('#recent-medicines > .card-hover')];
    const dashboardNotes = new Map(dashboardCards.map((card) => [
        card.querySelector('h4')?.textContent.trim(),
        card.querySelector('.flex.flex-col.items-end span:nth-child(2)')?.textContent.trim() ?? ''
    ]));

    return cards.map((card, index) => {
        const name = card.querySelector('h4')?.textContent.trim() ?? 'Medicine';
        const quantityText = readDetail(card, 'fa-sort-numeric-up');
        const expiryText = readDetail(card, 'fa-calendar').replace(/^Expires:\s*/i, '');
        const statusText = card.querySelector('.flex.flex-col.items-end span')?.textContent.toLowerCase() ?? '';
        const expiryDate = new Date(expiryText);

        return {
            id: 'seed-' + (index + 1),
            name,
            dosage: readDetail(card, 'fa-prescription-bottle'),
            timings: readDetail(card, 'fa-clock').split(',').map((value) => value.trim()).filter(Boolean),
            quantity: Number.parseInt(quantityText, 10) || 0,
            expiry: dateToInputValue(expiryDate),
            status: statusText.includes('expired') ? 'expired' : statusText.includes('expiring') ? 'expiring' : 'active',
            daysLabel: dashboardNotes.get(name) ?? ''
        };
    });
}

function loadSavedMedicines(seedMedicines) {
    try {
        const saved = JSON.parse(window.localStorage.getItem(storageKey));
        if (!Array.isArray(saved)) return seedMedicines;
        return saved.filter((item) => item && typeof item.id === 'string' &&
            typeof item.name === 'string' && typeof item.dosage === 'string' &&
            Number.isInteger(item.quantity) && item.quantity >= 0 &&
            Array.isArray(item.timings) && typeof item.expiry === 'string' &&
            ['active', 'expiring', 'expired'].includes(item.status));
    } catch {
        return seedMedicines;
    }
}

function saveMedicines() {
    try {
        window.localStorage.setItem(storageKey, JSON.stringify(medicines));
    } catch {
        showErrorMessage('Changes could not be saved in this browser.');
    }
}

function getDaysUntil(expiry) {
    const [year, month, day] = expiry.split('-').map(Number);
    const expiryDate = new Date(year, month - 1, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.ceil((expiryDate.getTime() - today.getTime()) / 86400000);
}

function getExpiryStatus(expiry) {
    const days = getDaysUntil(expiry);
    if (days < 0) return 'expired';
    if (days <= 30) return 'expiring';
    return 'active';
}

function getExpiryLabel(expiry) {
    const [year, month, day] = expiry.split('-').map(Number);
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        .format(new Date(year, month - 1, day));
}

function setDetail(card, iconClass, value) {
    const icon = card.querySelector('i.' + iconClass);
    const label = icon?.parentElement?.querySelector('span');
    if (label) label.textContent = value;
}

function statusLabel(status) {
    return status === 'expired' ? 'Expired' : status === 'expiring' ? 'Expiring Soon' : 'Active';
}

function statusClasses(status) {
    return status === 'expired'
        ? 'bg-red-100 text-red-800'
        : status === 'expiring'
            ? 'bg-yellow-100 text-yellow-800'
            : 'bg-green-100 text-green-800';
}

function updateCard(card, medicine, isDashboardCard) {
    card.dataset.medicineId = medicine.id;
    card.querySelector('h4').textContent = medicine.name;
    setDetail(card, 'fa-prescription-bottle', medicine.dosage);
    setDetail(card, 'fa-clock', medicine.timings.join(', ') || 'No timing selected');

    const quantityLabel = card.querySelector('i.fa-sort-numeric-up')?.parentElement?.querySelector('span');
    if (quantityLabel) {
        quantityLabel.classList.remove('text-yellow-600', 'text-red-600', 'font-semibold');
        quantityLabel.textContent = medicine.quantity + ' tablets remaining';
        if (medicine.quantity > 0 && medicine.quantity <= 5) quantityLabel.classList.add('text-yellow-600', 'font-semibold');
        if (medicine.quantity === 0) quantityLabel.classList.add('text-red-600', 'font-semibold');
    }
    setDetail(card, 'fa-calendar', 'Expires: ' + getExpiryLabel(medicine.expiry));

    const badgeHolder = card.querySelector('.flex.flex-col.items-end.space-y-2');
    const badges = badgeHolder?.querySelectorAll('span') ?? [];
    if (badges[0]) {
        badges[0].className = statusClasses(medicine.status) + ' px-3 py-1 rounded-full text-xs font-medium';
        badges[0].textContent = statusLabel(medicine.status);
    }

    if (isDashboardCard && badges[1]) {
        const days = getDaysUntil(medicine.expiry);
        const label = medicine.daysLabel || (days < 0 ? Math.abs(days) + ' days overdue' : days + ' days left');
        badges[1].textContent = label;
        badges[1].classList.toggle('hidden', medicine.status !== 'expiring');
    }

    if (!isDashboardCard && badgeHolder) {
        let lowStockBadge = badgeHolder.querySelector('[data-low-stock]');
        if (medicine.quantity > 0 && medicine.quantity <= 5) {
            if (!lowStockBadge) {
                lowStockBadge = document.createElement('div');
                lowStockBadge.dataset.lowStock = '';
                lowStockBadge.className = 'bg-yellow-500 text-white px-3 py-1 rounded-bl-lg text-xs font-medium';
                lowStockBadge.innerHTML = '<i class="fas fa-exclamation-triangle mr-1" aria-hidden="true"></i>Low Stock';
                badgeHolder.append(lowStockBadge);
            }
        } else {
            lowStockBadge?.remove();
        }
    }

    const buttons = [...card.querySelectorAll('button')];
    buttons.forEach((button) => {
        button.type = 'button';
        if (button.title === 'Edit Medicine') button.dataset.action = 'edit';
        else if (button.title === 'Delete Medicine') button.dataset.action = 'delete';
        else if (button.textContent.includes('Take Dose') || button.dataset.action === 'take-dose') button.dataset.action = 'take-dose';
    });

    const takeButton = card.querySelector('[data-action="take-dose"]');
    if (takeButton) {
        const cannotTake = medicine.status === 'expired' || medicine.quantity === 0;
        takeButton.disabled = cannotTake;
        takeButton.className = cannotTake
            ? 'flex-1 bg-gray-400 text-white px-4 py-2 rounded-lg cursor-not-allowed text-sm font-medium'
            : 'flex-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all transform hover:scale-105 text-sm font-medium';
        takeButton.innerHTML = cannotTake
            ? '<i class="fas fa-ban mr-2" aria-hidden="true"></i>' + (medicine.status === 'expired' ? 'Expired' : 'Out of Stock')
            : '<i class="fas fa-pills mr-2" aria-hidden="true"></i>Take Dose';
    }
}

function createCard(medicine, template, isDashboardCard) {
    const card = template.cloneNode(true);
    updateCard(card, medicine, isDashboardCard);
    return card;
}

function updateStatistics() {
    const lowStock = medicines.filter((medicine) => medicine.quantity > 0 && medicine.quantity <= 5).length;
    const expiring = medicines.filter((medicine) => medicine.status === 'expiring').length;
    const expired = medicines.filter((medicine) => medicine.status === 'expired').length;
    const values = {
        'total-medicines': medicines.length,
        'low-stock': lowStock,
        'expiring-soon': expiring,
        expired
    };

    Object.entries(values).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = String(value);
    });
    Object.entries({
        'profile-total-medicines': medicines.length,
        'profile-low-stock': lowStock,
        'profile-expiring-soon': expiring,
        'profile-expired': expired
    }).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = String(value);
    });
}

function renderMedicines() {
    const list = document.getElementById('all-medicines-list');
    const recent = document.getElementById('recent-medicines');
    const listCards = medicines.map((medicine) => createCard(medicine, listCardTemplate, false));
    const recentCards = medicines.slice(0, 3).map((medicine) => createCard(medicine, dashboardCardTemplate, true));

    if (listCards.length === 0) {
        const emptyList = document.createElement('p');
        emptyList.className = 'rounded-lg bg-gray-50 p-6 text-center text-gray-500';
        emptyList.textContent = 'No medicines yet. Add a medicine to get started.';
        listCards.push(emptyList);
    }
    if (recentCards.length === 0) {
        const emptyRecent = document.createElement('p');
        emptyRecent.className = 'rounded-lg bg-gray-50 p-6 text-center text-gray-500';
        emptyRecent.textContent = 'No medicines to show yet.';
        recentCards.push(emptyRecent);
    }

    list.replaceChildren(...listCards);
    recent.replaceChildren(...recentCards);
    updateStatistics();
}

function getMedicine(id) {
    return medicines.find((medicine) => medicine.id === id);
}

function takeDose(id) {
    const medicine = getMedicine(id);
    if (!medicine || medicine.status === 'expired' || medicine.quantity <= 0) return;
    medicine.quantity -= 1;
    saveMedicines();
    renderMedicines();
    showSuccessMessage(medicine.name + ': ' + medicine.quantity + ' tablets remaining.');
}

function resetMedicineForm(form, submitButton, cancelButton, defaultSubmitMarkup) {
    form.reset();
    delete form.dataset.editingId;
    editingMedicineId = null;
    document.querySelector('#add-medicine-page h3').textContent = 'Add New Medicine';
    submitButton.innerHTML = defaultSubmitMarkup;
    cancelButton.classList.add('hidden');
}

function beginEdit(medicine, form, submitButton, cancelButton) {
    const addMedicineLink = document.querySelector('.nav-link[data-page="add-medicine"]');
    addMedicineLink.click();

    editingMedicineId = medicine.id;
    form.dataset.editingId = medicine.id;
    document.getElementById('medicine-name').value = medicine.name;
    document.getElementById('medicine-dosage').value = medicine.dosage;
    document.getElementById('medicine-quantity').value = String(medicine.quantity);
    document.getElementById('medicine-expiry').value = medicine.expiry;
    document.querySelectorAll('input[name="timing"]').forEach((checkbox) => {
        checkbox.checked = medicine.timings.includes(checkbox.value);
    });

    document.querySelector('#add-medicine-page h3').textContent = 'Edit Medicine';
    submitButton.innerHTML = '<i class="fas fa-save mr-2" aria-hidden="true"></i>Save Changes';
    cancelButton.classList.remove('hidden');
}

export function setupMedicineForm() {
    const list = document.getElementById('all-medicines-list');
    const recent = document.getElementById('recent-medicines');
    const form = document.getElementById('medicine-form');
    const submitButton = form.querySelector('button[type="submit"]');
    const defaultSubmitMarkup = submitButton.innerHTML;
    const cancelButton = document.createElement('button');
    cancelButton.type = 'button';
    cancelButton.className = 'hidden w-full rounded-lg bg-gray-100 px-6 py-3 font-medium text-gray-700 hover:bg-gray-200';
    cancelButton.textContent = 'Cancel editing';
    submitButton.before(cancelButton);

    listCardTemplate = list.querySelector('.card-hover')?.cloneNode(true);
    dashboardCardTemplate = recent.querySelector('.card-hover')?.cloneNode(true);
    if (!listCardTemplate || !dashboardCardTemplate) {
        showErrorMessage('The medicine list could not be initialized.');
        return;
    }

    medicines = loadSavedMedicines(readSeedMedicines());
    renderMedicines();

    [list, recent].forEach((container) => {
        container.addEventListener('click', (event) => {
            const button = event.target.closest('button[data-action]');
            if (!button) return;
            const card = button.closest('[data-medicine-id]');
            const medicine = card && getMedicine(card.dataset.medicineId);
            if (!medicine) return;

            if (button.dataset.action === 'take-dose') takeDose(medicine.id);
            if (button.dataset.action === 'edit') beginEdit(medicine, form, submitButton, cancelButton);
            if (button.dataset.action === 'delete') {
                if (!window.confirm('Delete ' + medicine.name + ' from your medicine list?')) return;
                medicines = medicines.filter((item) => item.id !== medicine.id);
                saveMedicines();
                renderMedicines();
                showSuccessMessage(medicine.name + ' was deleted.');
            }
        });
    });

    cancelButton.addEventListener('click', () => resetMedicineForm(form, submitButton, cancelButton, defaultSubmitMarkup));

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const selectedTimings = [...document.querySelectorAll('input[name="timing"]:checked')]
            .map((checkbox) => checkbox.value);
        if (selectedTimings.length === 0) {
            showErrorMessage('Please select at least one timing option');
            return;
        }

        const values = {
            name: document.getElementById('medicine-name').value.trim(),
            dosage: document.getElementById('medicine-dosage').value.trim(),
            quantity: Number.parseInt(document.getElementById('medicine-quantity').value, 10),
            expiry: document.getElementById('medicine-expiry').value,
            timings: selectedTimings
        };

        if (editingMedicineId) {
            const medicine = getMedicine(editingMedicineId);
            if (!medicine) return;
            Object.assign(medicine, values, {
                status: getExpiryStatus(values.expiry),
                daysLabel: ''
            });
            showSuccessMessage(values.name + ' was updated.');
        } else {
            medicines.unshift({
                id: 'medicine-' + Date.now(),
                ...values,
                status: getExpiryStatus(values.expiry),
                daysLabel: ''
            });
            showSuccessMessage(values.name + ' was added.');
        }

        saveMedicines();
        renderMedicines();
        resetMedicineForm(form, submitButton, cancelButton, defaultSubmitMarkup);
        document.querySelector('.nav-link[data-page="medicines"]').click();
    });
}
