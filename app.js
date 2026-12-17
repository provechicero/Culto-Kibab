"use strict";
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '6402e47b-12db-4669-9042-11e1394255db';
const ADMIN_PIN_STORAGE_KEY = 'adminPin';
const base_price = 4;
const min_quantity = 1;
const max_quantity = 1;
let quantity = 1;
let currentSummary = '';
let currentTotalText = '';
function getRequiredElement(selector) {
    const element = document.querySelector(selector);
    if (!element) {
        throw new Error(`Element with selector '${selector}' is missing from the DOM.`);
    }
    return element;
}
const quantityIncreaseBtn = getRequiredElement('#quantity-increase-btn');
const quantityDecreaseBtn = getRequiredElement('#quantity-decrease-btn');
const orderSubmitBtn = getRequiredElement('#order-submit-btn');
const quantityValue = getRequiredElement('#quantity-value');
const orderSummaryText = getRequiredElement('#order-summary-text');
const orderTotalPrice = getRequiredElement('#order-total-price');
const confirmationDetail = getRequiredElement('#confirmation-detail');
const orderModal = getRequiredElement('#order-modal');
const modalOrderSummary = getRequiredElement('#modal-order-summary');
const modalOrderTotal = getRequiredElement('#modal-order-total');
const modalCancelBtn = getRequiredElement('#modal-cancel-btn');
const modalConfirmBtn = getRequiredElement('#modal-confirm-btn');
const modalConfirmLabel = getRequiredElement('#modal-confirm-label');
const customerNameInput = getRequiredElement('#customer-name-input');
const modalErrorText = getRequiredElement('#modal-error-text');
const confirmationModal = getRequiredElement('#confirmation-modal');
const confirmationCloseBtn = getRequiredElement('#confirmation-close-btn');
const stockWarning = getRequiredElement('#stock-warning');
const adminAccessBtn = getRequiredElement('#admin-access-btn');
const adminAccessModal = getRequiredElement('#admin-access-modal');
const adminAccessPin = getRequiredElement('#admin-access-pin');
const adminAccessError = getRequiredElement('#admin-access-error');
const adminAccessCancelBtn = getRequiredElement('#admin-access-cancel-btn');
const adminAccessSubmitBtn = getRequiredElement('#admin-access-submit-btn');
const adminAccessSubmitLabel = getRequiredElement('#admin-access-submit-label');
const extrasCheckboxes = document.querySelectorAll('input[name="extras"]');
const doubleSauceCheckbox = document.querySelector('input[name="extras"][value="doble salsa"]');
const EuroFormatter = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
});
function formatEuro(amount) {
    return EuroFormatter.format(amount);
}
function getSelectedExtras() {
    let extrasCost = 0;
    const selectedExtras = [];
    extrasCheckboxes.forEach((checkbox) => {
        if (checkbox.checked && !checkbox.disabled) {
            const extraPrice = parseFloat(checkbox.dataset.price || '0');
            extrasCost += extraPrice;
            selectedExtras.push(checkbox.value);
        }
    });
    return { extrasCost, selectedExtras };
}
function updateOrderSummary() {
    const { extrasCost, selectedExtras } = getSelectedExtras();
    const totalPrice = (base_price + extrasCost) * quantity;
    const quantityPrefix = quantity > 1 ? `${quantity} kebabs` : `${quantity} kebab`;
    const extrasText = selectedExtras.length > 0 ? ` con ${selectedExtras.join(', ')}` : '';
    currentSummary = `${quantityPrefix}${extrasText}`;
    currentTotalText = formatEuro(totalPrice);
    quantityValue.textContent = quantity.toString();
    orderSummaryText.textContent = currentSummary;
    orderTotalPrice.textContent = currentTotalText;
    quantityDecreaseBtn.disabled = quantity <= min_quantity;
    quantityIncreaseBtn.disabled = quantity >= max_quantity;
    orderSubmitBtn.disabled = quantity < min_quantity || quantity > max_quantity;
}
function updateStockWarning() {
    const missingIngredients = document.querySelectorAll('.ingredient-list .badge--error');
    stockWarning.hidden = missingIngredients.length === 0;
}
function applyIngredientStock(stock) {
    for (const [ingredientKey, isInStock] of Object.entries(stock)) {
        const item = document.querySelector(`li[data-ingredient="${ingredientKey}"]`);
        if (!item)
            continue;
        const badge = item.querySelector('.badge');
        const icon = badge?.querySelector('.material-symbols-outlined');
        const label = badge?.querySelector('span:last-child');
        if (badge && icon && label) {
            badge.classList.toggle('badge--success', isInStock);
            badge.classList.toggle('badge--error', !isInStock);
            icon.textContent = isInStock ? 'check_circle' : 'cancel';
            label.textContent = isInStock ? 'Stock: Sí' : 'Stock: No';
        }
    }
    if (doubleSauceCheckbox && typeof stock.sauce === 'boolean') {
        doubleSauceCheckbox.disabled = !stock.sauce;
        if (!stock.sauce) {
            doubleSauceCheckbox.checked = false;
        }
    }
    updateStockWarning();
    updateOrderSummary();
}
async function loadStockFromServer() {
    try {
        const response = await fetch('/api/stock', { cache: 'no-store' });
        if (!response.ok)
            return;
        const stock = (await response.json());
        applyIngredientStock(stock);
    }
    catch {
        // Fallback to static HTML stock when running locally without backend
    }
}
function resetOrder() {
    quantity = min_quantity;
    extrasCheckboxes.forEach((checkbox) => {
        checkbox.checked = false;
    });
    updateOrderSummary();
}
async function sendOrderEmail(customerName, orderSummary, orderTotal) {
    const formData = new FormData();
    formData.append('access_key', WEB3FORMS_ACCESS_KEY);
    formData.append('from_name', 'Culto Kibab');
    formData.append('subject', `Pedido de ${customerName} (${orderTotal}) — Culto Kibab`);
    formData.append('Cliente', customerName);
    formData.append('Pedido', orderSummary);
    formData.append('Total', orderTotal);
    try {
        const response = await fetch(WEB3FORMS_ENDPOINT, {
            method: 'POST',
            body: formData,
        });
        if (!response.ok) {
            return false;
        }
        const data = (await response.json());
        return data.success;
    }
    catch {
        return false;
    }
}
async function verifyAdminPin(pin) {
    try {
        const response = await fetch('/api/stock', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'verify', pin }),
        });
        if (response.ok)
            return 'valid';
        if (response.status === 401)
            return 'invalid';
        return 'error';
    }
    catch {
        return 'error';
    }
}
quantityDecreaseBtn.addEventListener('click', () => {
    if (quantity > min_quantity) {
        quantity -= 1;
        updateOrderSummary();
    }
});
quantityIncreaseBtn.addEventListener('click', () => {
    if (quantity < max_quantity) {
        quantity += 1;
        updateOrderSummary();
    }
});
extrasCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener('change', updateOrderSummary);
});
orderSubmitBtn.addEventListener('click', () => {
    modalOrderSummary.textContent = currentSummary;
    modalOrderTotal.textContent = currentTotalText;
    modalErrorText.hidden = true;
    orderModal.showModal();
});
modalCancelBtn.addEventListener('click', () => {
    orderModal.close();
});
modalConfirmBtn.addEventListener('click', async () => {
    const customerName = customerNameInput.value.trim();
    if (!customerName) {
        modalErrorText.textContent = 'Pon tu nombre para saber de quién es el pedido.';
        modalErrorText.hidden = false;
        customerNameInput.focus();
        return;
    }
    modalErrorText.hidden = true;
    modalConfirmBtn.disabled = true;
    modalCancelBtn.disabled = true;
    modalConfirmLabel.textContent = 'Enviando...';
    try {
        const isSent = await sendOrderEmail(customerName, currentSummary, currentTotalText);
        if (isSent) {
            orderModal.close();
            confirmationDetail.textContent = `${customerName}, has pedido ${currentSummary} por un total de ${currentTotalText}.`;
            customerNameInput.value = '';
            resetOrder();
            confirmationModal.showModal();
        }
        else {
            modalErrorText.textContent = 'No se pudo enviar el pedido. Inténtalo de nuevo.';
            modalErrorText.hidden = false;
        }
    }
    finally {
        modalConfirmBtn.disabled = false;
        modalCancelBtn.disabled = false;
        modalConfirmLabel.textContent = 'Confirmar';
    }
});
confirmationCloseBtn.addEventListener('click', () => {
    confirmationModal.close();
});
adminAccessBtn.addEventListener('click', () => {
    adminAccessPin.value = '';
    adminAccessError.hidden = true;
    adminAccessModal.showModal();
    adminAccessPin.focus();
});
adminAccessCancelBtn.addEventListener('click', () => {
    adminAccessModal.close();
});
adminAccessSubmitBtn.addEventListener('click', async () => {
    const pin = adminAccessPin.value.trim();
    if (!pin) {
        adminAccessError.textContent = 'Introduce el código maestro.';
        adminAccessError.hidden = false;
        adminAccessPin.focus();
        return;
    }
    adminAccessError.hidden = true;
    adminAccessSubmitBtn.disabled = true;
    adminAccessCancelBtn.disabled = true;
    adminAccessSubmitLabel.textContent = 'Comprobando...';
    try {
        const result = await verifyAdminPin(pin);
        if (result === 'valid') {
            sessionStorage.setItem(ADMIN_PIN_STORAGE_KEY, pin);
            window.location.href = 'admin.html';
            return;
        }
        if (result === 'invalid') {
            adminAccessError.textContent = 'Código incorrecto.';
            adminAccessPin.value = '';
            adminAccessPin.focus();
        }
        else {
            adminAccessError.textContent = 'Error de conexión con el servidor.';
        }
        adminAccessError.hidden = false;
    }
    finally {
        adminAccessSubmitBtn.disabled = false;
        adminAccessCancelBtn.disabled = false;
        adminAccessSubmitLabel.textContent = 'Entrar';
    }
});
adminAccessPin.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        adminAccessSubmitBtn.click();
    }
});
updateOrderSummary();
updateStockWarning();
loadStockFromServer();
//# sourceMappingURL=app.js.map