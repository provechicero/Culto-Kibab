"use strict";
(() => {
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
    const stockToggles = document.querySelectorAll('.stock-toggle[data-ingredient]');
    function showStatus(message, isError) {
        adminStatusText.textContent = message;
        adminStatusText.hidden = false;
        adminStatusText.classList.toggle('admin-status-text--error', isError);
        adminStatusText.classList.toggle('admin-status-text--success', !isError);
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
        }
        catch {
            showStatus('No se pudo cargar el stock actual del servidor.', true);
        }
    }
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
                showStatus('PIN incorrecto.', true);
                return;
            }
            if (!response.ok) {
                showStatus('No se pudieron guardar los cambios.', true);
                return;
            }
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
    loadCurrentStock();
})();
//# sourceMappingURL=admin.js.map