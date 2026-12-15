"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const base_price = 4.5;
const min_quantity = 1;
const max_quantity = 4;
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
const orderConfirmation = getRequiredElement('#order-confirmation');
const confirmationDetail = getRequiredElement('#confirmation-detail');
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
    let selectedExtras = [];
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
    orderConfirmation.hidden = true;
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
    confirmationDetail.textContent = `${currentSummary} — ${currentTotalText}`;
    orderConfirmation.hidden = false;
    orderConfirmation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
updateOrderSummary();
//# sourceMappingURL=app.js.map