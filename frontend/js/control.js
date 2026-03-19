const API_URL = 'http://localhost:3000/api/carros';

let carros = [];

const elements = {
    carroForm: document.getElementById('carroForm'),
    carrosList: document.getElementById('carrosList'),
    totalCarros: document.getElementById('totalCarros'),
    ultimoRegistro: document.getElementById('ultimoRegistro'),
    searchInput: document.getElementById('searchInput'),
    modal: document.getElementById('modal'),
    editForm: document.getElementById('editForm'),
    modalCloseButtons: document.querySelectorAll('.modal-close')
};

async function fetchCarros() {
    try {
        const response = await fetch(API_URL, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.success) {
            carros = data.data;
            renderCarros(carros);
            updateStats();
        }
    } catch (error) {
        console.error('Error al obtener carros:', error);
        showNotification('Error al cargar los carros', 'error');
    }
}

async function crearCarro(carroData) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(carroData)
        });

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.success) {
            showNotification('Carro creado exitosamente', 'success');
            await fetchCarros();
            elements.carroForm.reset();
        }
    } catch (error) {
        console.error('Error al crear carro:', error);
        showNotification('Error al crear el carro', 'error');
    }
}

async function actualizarCarro(id, carroData) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(carroData)
        });

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.success) {
            showNotification('Carro actualizado exitosamente', 'success');
            closeModal();
            await fetchCarros();
        }
    } catch (error) {
        console.error('Error al actualizar carro:', error);
        showNotification('Error al actualizar el carro', 'error');
    }
}

async function eliminarCarro(id) {
    if (!confirm('¿Estás seguro de eliminar este carro?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const data = await response.json();

        if (data.success) {
            const carro = data.data;
            showNotification(`${carro.marca} ${carro.modelo} eliminado exitosamente`, 'success');
            await fetchCarros();
        }
    } catch (error) {
        console.error('Error al eliminar carro:', error);
        showNotification('Error al eliminar el carro', 'error');
    }
}

function renderCarros(carrosToRender) {
    if (!carrosToRender || carrosToRender.length === 0) {
        elements.carrosList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon"></div>
                <p>No hay carros registrados</p>
                <small>Agrega tu primer carro usando el formulario</small>
            </div>
        `;
        return;
    }

    elements.carrosList.innerHTML = carrosToRender.map(carro => {
        const marca = carro.marca || '';
        const modelo = carro.modelo || '';
        const anio = carro.anio || '';
        const placa = carro.placa || '';
        
        return `
            <div class="carro-card" data-id="${carro.id}">
                <div class="carro-header">
                    <div class="carro-info">
                        <h3>${marca} ${modelo}</h3>
                        <p>Placa: ${placa}</p>
                    </div>
                </div>
                <div class="carro-details">
                    <div class="detail-item">
                        <label>Marca</label>
                        <span>${marca}</span>
                    </div>
                    <div class="detail-item">
                        <label>Modelo</label>
                        <span>${modelo}</span>
                    </div>
                    <div class="detail-item">
                        <label>Año</label>
                        <span>${anio}</span>
                    </div>
                    <div class="detail-item">
                        <label>Placa</label>
                        <span>${placa}</span>
                    </div>
                </div>
                <div class="carro-actions">
                    <button class="btn btn-edit" onclick="editarCarro(${carro.id})">
                        Editar
                    </button>
                    <button class="btn btn-delete" onclick="eliminarCarro(${carro.id})">
                        Eliminar
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function updateStats() {
    elements.totalCarros.textContent = carros.length;
    
    if (carros.length > 0) {
        const ultimoCarro = carros[carros.length - 1];
        elements.ultimoRegistro.textContent = `${ultimoCarro.marca} ${ultimoCarro.modelo}`;
    } else {
        elements.ultimoRegistro.textContent = '--';
    }
}

function editarCarro(id) {
    const carro = carros.find(c => c.id === id);
    if (!carro) return;

    document.getElementById('editId').value = carro.id;
    document.getElementById('editMarca').value = carro.marca;
    document.getElementById('editModelo').value = carro.modelo;
    document.getElementById('editAnio').value = carro.anio;
    document.getElementById('editPlaca').value = carro.placa;

    openModal();
}

function openModal() {
    elements.modal.classList.add('active');
}

function closeModal() {
    elements.modal.classList.remove('active');
    elements.editForm.reset();
}

function filterCarros(searchTerm) {
    const filtered = carros.filter(carro => {
        const marca = (carro.marca || '').toLowerCase();
        const modelo = (carro.modelo || '').toLowerCase();
        const placa = (carro.placa || '').toLowerCase();
        const term = searchTerm.toLowerCase();
        
        return marca.includes(term) || modelo.includes(term) || placa.includes(term);
    });
    
    renderCarros(filtered);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 24px;
        right: 24px;
        padding: 16px 24px;
        background: ${type === 'success' ? 'var(--md-success)' : 'var(--md-danger)'};
        color: white;
        border-radius: 4px;
        box-shadow: var(--md-elevation-2);
        z-index: 10000;
        font-family: 'Google Sans', sans-serif;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

elements.carroForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const carroData = {
        marca: formData.get('marca'),
        modelo: formData.get('modelo'),
        anio: parseInt(formData.get('anio')),
        placa: formData.get('placa')
    };
    
    await crearCarro(carroData);
});

elements.editForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const id = parseInt(document.getElementById('editId').value);
    const formData = new FormData(e.target);
    const carroData = {
        marca: formData.get('marca'),
        modelo: formData.get('modelo'),
        anio: parseInt(formData.get('anio')),
        placa: formData.get('placa')
    };
    
    await actualizarCarro(id, carroData);
});

elements.searchInput.addEventListener('input', (e) => {
    filterCarros(e.target.value);
});

elements.modalCloseButtons.forEach(button => {
    button.addEventListener('click', closeModal);
});

elements.modal.addEventListener('click', (e) => {
    if (e.target === elements.modal) {
        closeModal();
    }
});

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', () => {
    fetchCarros();
});
