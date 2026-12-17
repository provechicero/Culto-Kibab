"use strict";
(() => {
    const ADMIN_PIN_STORAGE_KEY = 'adminPin';
    function getRequiredElement(selector) {
        const element = document.querySelector(selector);
        if (!element) {
            throw new Error(`Element with selector '${selector}' is missing from the DOM.`);
        }
        return element;
    }
    const adminPinInput = getRequiredElement('#admin-pin-input');
    const saveStockBtn = getRequiredElement('#save-stock-btn');
    const saveStockLabel = getRequiredElement('#save-stock-label');
    const adminStatusText = getRequiredElement('#admin-status-text');
    const adminStockCount = getRequiredElement('#admin-stock-count');
    const stockToggles = document.querySelectorAll('.stock-toggle[data-ingredient]');
    const savedPin = sessionStorage.getItem(ADMIN_PIN_STORAGE_KEY);
    if (savedPin) {
        adminPinInput.value = savedPin;
    }
    function showStatus(message, isError) {
        adminStatusText.textContent = message;
        adminStatusText.hidden = false;
        adminStatusText.classList.toggle('admin-status-text--error', isError);
        adminStatusText.classList.toggle('admin-status-text--success', !isError);
    }
    function updateStockCount() {
        const activeCount = Array.from(stockToggles).filter((toggle) => toggle.checked).length;
        adminStockCount.textContent = `${activeCount}/${stockToggles.length}`;
    }
    async function loadCurrentStock() {
        try {
            const response = await fetch('/api/stock', { cache: 'no-store' });
            if (!response.ok) {
                throw new Error('Failed to fetch stock');
            }
            const stock = (await response.json());
            stockToggles.forEach((toggle) => {
                const key = toggle.dataset.ingredient;
                if (key && typeof stock[key] === 'boolean') {
                    toggle.checked = stock[key];
                }
            });
            updateStockCount();
        }
        catch {
            showStatus('No se pudo cargar el stock actual del servidor.', true);
        }
    }
    stockToggles.forEach((toggle) => {
        toggle.addEventListener('change', updateStockCount);
    });
    saveStockBtn.addEventListener('click', async () => {
        const pin = adminPinInput.value.trim();
        if (!pin) {
            showStatus('Introduce tu PIN maestro para guardar.', true);
            adminPinInput.focus();
            return;
        }
        const updatedStock = {};
        stockToggles.forEach((toggle) => {
            const key = toggle.dataset.ingredient;
            if (key) {
                updatedStock[key] = toggle.checked;
            }
        });
        saveStockBtn.disabled = true;
        saveStockLabel.textContent = 'Guardando...';
        try {
            const response = await fetch('/api/stock', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ pin, stock: updatedStock }),
            });
            if (response.status === 401) {
                sessionStorage.removeItem(ADMIN_PIN_STORAGE_KEY);
                showStatus('PIN incorrecto.', true);
                return;
            }
            if (!response.ok) {
                showStatus('No se pudieron guardar los cambios.', true);
                return;
            }
            sessionStorage.setItem(ADMIN_PIN_STORAGE_KEY, pin);
            showStatus('Stock actualizado en la web.', false);
        }
        catch {
            showStatus('Error de conexión con el servidor.', true);
        }
        finally {
            saveStockBtn.disabled = false;
            saveStockLabel.textContent = 'Guardar stock';
        }
    });
    adminPinInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            saveStockBtn.click();
        }
    });
    loadCurrentStock();
})();
//# sourceMappingURL=admin.js.map