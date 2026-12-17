(() => {
    function getRequiredElement<T extends HTMLElement>(selector: string): T {
        const element = document.querySelector<T>(selector)
        if (!element) {
            throw new Error(`Element with selector '${selector}' is missing from the DOM.`)
        }
        return element
    }

    const adminPinInput = getRequiredElement<HTMLInputElement>('#admin-pin-input')
    const saveStockBtn = getRequiredElement<HTMLButtonElement>('#save-stock-btn')
    const saveStockLabel = getRequiredElement<HTMLSpanElement>('#save-stock-label')
    const adminStatusText = getRequiredElement<HTMLParagraphElement>('#admin-status-text')

    const stockToggles = document.querySelectorAll<HTMLInputElement>('.stock-toggle[data-ingredient]')

    function showStatus(message: string, isError: boolean): void {
        adminStatusText.textContent = message
        adminStatusText.hidden = false
        adminStatusText.classList.toggle('admin-status-text--error', isError)
        adminStatusText.classList.toggle('admin-status-text--success', !isError)
    }

    async function loadCurrentStock(): Promise<void> {
        try {
            const response = await fetch('/api/stock', { cache: 'no-store' })
            if (!response.ok) {
                throw new Error('Failed to fetch stock')
            }

            const stock = (await response.json()) as Record<string, boolean>

            stockToggles.forEach((toggle) => {
                const key = toggle.dataset.ingredient
                if (key && typeof stock[key] === 'boolean') {
                    toggle.checked = stock[key]
                }
            })
        } catch {
            showStatus('No se pudo cargar el stock actual del servidor.', true)
        }
    }

    saveStockBtn.addEventListener('click', async () => {
        const pin = adminPinInput.value.trim()

        if (!pin) {
            showStatus('Introduce tu PIN maestro para guardar.', true)
            adminPinInput.focus()
            return
        }

        const updatedStock: Record<string, boolean> = {}
        stockToggles.forEach((toggle) => {
            const key = toggle.dataset.ingredient
            if (key) {
                updatedStock[key] = toggle.checked
            }
        })

        saveStockBtn.disabled = true
        saveStockLabel.textContent = 'Guardando...'

        try {
            const response = await fetch('/api/stock', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ pin, stock: updatedStock }),
            })

            if (response.status === 401) {
                showStatus('PIN incorrecto.', true)
                return
            }

            if (!response.ok) {
                showStatus('No se pudieron guardar los cambios.', true)
                return
            }

            showStatus('Stock actualizado en la web.', false)
        } catch {
            showStatus('Error de conexión con el servidor.', true)
        } finally {
            saveStockBtn.disabled = false
            saveStockLabel.textContent = 'Guardar stock'
        }
    })

    loadCurrentStock()
})()