interface SelectedExtras {
    extrasCost: number
    selectedExtras: string[]
}

const base_price: number = 4
const min_quantity: number = 1
const max_quantity: number = 1
let quantity: number = 1
let currentSummary: string = ''
let currentTotalText: string = ''

function getRequiredElement<T extends HTMLElement>(selector: string): T {
    const element = document.querySelector<T>(selector)
    if (!element) {
        throw new Error(`Element with selector '${selector}' is missing from the DOM.`)
    }
    return element
}

const quantityIncreaseBtn = getRequiredElement<HTMLButtonElement>('#quantity-increase-btn')
const quantityDecreaseBtn = getRequiredElement<HTMLButtonElement>('#quantity-decrease-btn')
const orderSubmitBtn = getRequiredElement<HTMLButtonElement>('#order-submit-btn')
const quantityValue = getRequiredElement<HTMLSpanElement>('#quantity-value')
const orderSummaryText = getRequiredElement<HTMLSpanElement>('#order-summary-text')
const orderTotalPrice = getRequiredElement<HTMLSpanElement>('#order-total-price')
const confirmationDetail = getRequiredElement<HTMLParagraphElement>('#confirmation-detail')
const orderModal = getRequiredElement<HTMLDialogElement>('#order-modal')
const modalOrderSummary = getRequiredElement<HTMLSpanElement>('#modal-order-summary')
const modalOrderTotal = getRequiredElement<HTMLSpanElement>('#modal-order-total')
const modalCancelBtn = getRequiredElement<HTMLButtonElement>('#modal-cancel-btn')
const modalConfirmBtn = getRequiredElement<HTMLButtonElement>('#modal-confirm-btn')
const confirmationModal = getRequiredElement<HTMLDialogElement>('#confirmation-modal')
const confirmationCloseBtn = getRequiredElement<HTMLButtonElement>('#confirmation-close-btn')
const stockWarning = getRequiredElement<HTMLDivElement>('#stock-warning')

const extrasCheckboxes = document.querySelectorAll<HTMLInputElement>('input[name="extras"]')

const EuroFormatter = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
})

function formatEuro(amount: number): string {
    return EuroFormatter.format(amount)
}

function getSelectedExtras(): SelectedExtras {
    let extrasCost: number = 0
    const selectedExtras: string[] = []

    extrasCheckboxes.forEach((checkbox) => {
        if (checkbox.checked) {
            const extraPrice = parseFloat(checkbox.dataset.price || '0')
            extrasCost += extraPrice
            selectedExtras.push(checkbox.value)
        }
    })

    return { extrasCost, selectedExtras }
}

function updateOrderSummary(): void {
    const { extrasCost, selectedExtras } = getSelectedExtras()
    const totalPrice = (base_price + extrasCost) * quantity

    const quantityPrefix: string = quantity > 1 ? `${quantity} kebabs` : `${quantity} kebab`
    const extrasText: string = selectedExtras.length > 0 ? ` con ${selectedExtras.join(', ')}` : ''

    currentSummary = `${quantityPrefix}${extrasText}`
    currentTotalText = formatEuro(totalPrice)

    quantityValue.textContent = quantity.toString()
    orderSummaryText.textContent = currentSummary
    orderTotalPrice.textContent = currentTotalText
    quantityDecreaseBtn.disabled = quantity <= min_quantity
    quantityIncreaseBtn.disabled = quantity >= max_quantity
    orderSubmitBtn.disabled = quantity < min_quantity || quantity > max_quantity
}

function updateStockWarning(): void {
    const missingIngredients = document.querySelectorAll('.ingredient-list .badge--error')
    stockWarning.hidden = missingIngredients.length === 0
}

function resetOrder(): void {
    quantity = min_quantity
    extrasCheckboxes.forEach((checkbox) => {
        checkbox.checked = false
    })
    updateOrderSummary()
}

quantityDecreaseBtn.addEventListener('click', () => {
    if (quantity > min_quantity) {
        quantity -= 1
        updateOrderSummary()
    }
})

quantityIncreaseBtn.addEventListener('click', () => {
    if (quantity < max_quantity) {
        quantity += 1
        updateOrderSummary()
    }
})

extrasCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener('change', updateOrderSummary)
})

orderSubmitBtn.addEventListener('click', () => {
    modalOrderSummary.textContent = currentSummary
    modalOrderTotal.textContent = currentTotalText
    orderModal.showModal()
})

modalCancelBtn.addEventListener('click', () => {
    orderModal.close()
})

modalConfirmBtn.addEventListener('click', () => {
    orderModal.close()
    confirmationDetail.textContent = `Has pedido ${currentSummary} por un total de ${currentTotalText}.`
    resetOrder()
    confirmationModal.showModal()
})

confirmationCloseBtn.addEventListener('click', () => {
    confirmationModal.close()
})

updateOrderSummary()
updateStockWarning()