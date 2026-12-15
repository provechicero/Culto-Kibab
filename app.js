"use strict";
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
const confirmationModal = getRequiredElement('#confirmation-modal');
const confirmationCloseBtn = getRequiredElement('#confirmation-close-btn');
const stockWarning = getRequiredElement('#stock-warning');
const extrasCheckboxes = document.querySelectorAll('input[name="extras"]');
const EuroFormatter = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
});
function formatEuro(amount) {
    return EuroFormatter.format(amount);
}
function getSelectedExtras() {
    let extrasCost = 0;
    const selectedExtras = [];
    extrasCheckboxes.forEach((checkbox) => {
        if (checkbox.checked) {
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
function resetOrder() {
    quantity = min_quantity;
    extrasCheckboxes.forEach((checkbox) => {
        checkbox.checked = false;
    });
    updateOrderSummary();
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
    orderModal.showModal();
});
modalCancelBtn.addEventListener('click', () => {
    orderModal.close();
});
modalConfirmBtn.addEventListener('click', () => {
    orderModal.close();
    confirmationDetail.textContent = `Has pedido ${currentSummary} por un total de ${currentTotalText}.`;
    resetOrder();
    confirmationModal.showModal();
});
confirmationCloseBtn.addEventListener('click', () => {
    confirmationModal.close();
});
updateOrderSummary();
updateStockWarning();
//# sourceMappingURL=app.js.map