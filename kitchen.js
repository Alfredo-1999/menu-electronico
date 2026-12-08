// Lo Nuestro Café - Lógica del Panel de Cocina

const demoOrders = [
  {
    id: 'demo-1',
    orderRef: 'LNC-1042',
    table: 'Mesa 4',
    time: '10:15 AM',
    status: 'Pendiente',
    total: 12.5,
    items: [
      { name: 'Café Americano', quantity: 2 },
      { name: 'Latte Caramelo', quantity: 1 }
    ]
  },
  {
    id: 'demo-2',
    orderRef: 'LNC-1043',
    table: 'Para Llevar',
    time: '10:22 AM',
    status: 'Preparando',
    total: 18.5,
    items: [
      { name: 'Desayuno Tradicional', quantity: 1 },
      { name: 'Cheesecake Berry', quantity: 2 }
    ]
  },
  {
    id: 'demo-3',
    orderRef: 'LNC-1044',
    table: 'Mesa 7',
    time: '10:35 AM',
    status: 'Listo',
    total: 26.4,
    items: [
      { name: 'Frappé Mocha', quantity: 3 },
      { name: 'Croissant de Mantequilla', quantity: 2 }
    ]
  }
];

let orders = [];
let currentFilter = 'activos';

// Elementos DOM
const ordersContainer = document.getElementById('kitchenOrdersContainer');
const statPending = document.getElementById('statPending');
const statPreparing = document.getElementById('statPreparing');
const statReady = document.getElementById('statReady');
const tabs = document.querySelectorAll('[data-kitchen-filter]');
const toastContainer = document.getElementById('toastContainer');

// Configuración de Firebase
const firebaseConfig = window.firebaseConfig || {};
const isFirebaseReady = Boolean(
  window.firebase &&
  firebaseConfig.projectId &&
  firebaseConfig.projectId !== 'TU_PROYECTO' &&
  firebaseConfig.projectId !== 'tu-project-id'
);
let db = null;

if (isFirebaseReady) {
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    db = firebase.firestore();
  } catch (err) {
    console.warn('Firebase no inicializado:', err);
  }
}

function formatMoney(value) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
  }).format(value);
}

function showToast(message, type = 'info') {
  if (!toastContainer) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, 2400);
}

function updateStats() {
  const pending = orders.filter((o) => o.status === 'Pendiente').length;
  const preparing = orders.filter((o) => o.status === 'Preparando').length;
  const ready = orders.filter((o) => o.status === 'Listo').length;

  if (statPending) statPending.textContent = pending;
  if (statPreparing) statPreparing.textContent = preparing;
  if (statReady) statReady.textContent = ready;
}

function getNextStatus(currentStatus) {
  switch (currentStatus) {
    case 'Pendiente':
      return { next: 'Preparando', label: 'Comenzar Preparación', nextLabel: 'Marcar como Listo' };
    case 'Preparando':
      return { next: 'Listo', label: 'Marcar como Listo', nextLabel: 'Despachar / Completar' };
    case 'Listo':
      return { next: 'Completado', label: 'Despachar / Entregado', nextLabel: null };
    default:
      return null;
  }
}

function getFilteredOrders() {
  if (currentFilter === 'activos') {
    return orders.filter((o) => o.status !== 'Completado');
  }
  if (currentFilter === 'todos') {
    return orders;
  }
  return orders.filter((o) => o.status === currentFilter);
}

function renderOrders() {
  updateStats();
  const visibleOrders = getFilteredOrders();

  if (!visibleOrders.length) {
    ordersContainer.innerHTML = `
      <div class="empty-kitchen-box">
        <h3>Sin comandas en esta sección</h3>
        <p>No hay órdenes con estado "${currentFilter}".</p>
      </div>
    `;
    return;
  }

  ordersContainer.innerHTML = visibleOrders
    .map((order) => {
      const statusClass = `status-${order.status.toLowerCase()}`;
      const action = getNextStatus(order.status);
      const itemsHtml = Array.isArray(order.items)
        ? order.items.map((item) => `<li><strong>${item.quantity}x</strong> ${item.name}</li>`).join('')
        : '<li>Sin detalles</li>';

      const actionBtn = action
        ? `<button class="btn-status" type="button" data-order-id="${order.id}" data-next-status="${action.next}">
             ${action.label} →
           </button>`
        : `<button disabled style="opacity:0.6; cursor:default;" type="button">Completada</button>`;

      return `
        <article class="kitchen-order">
          <div class="kitchen-order-header">
            <div>
              <div class="order-number">#${order.orderRef || order.id}</div>
              <div class="order-time">${order.time || 'Reciente'} · <strong>${order.table || 'WhatsApp'}</strong></div>
              ${order.customerName ? `<div style="font-size:0.86rem; font-weight:700; color:var(--primary); margin-top:2px;">👤 ${order.customerName}</div>` : ''}
              ${order.paymentMethod ? `<div style="font-size:0.75rem; color:var(--muted); margin-top:1px;">💳 ${order.paymentMethod}</div>` : ''}
            </div>
            <span class="status-pill ${statusClass}">${order.status}</span>
          </div>
          <ul>
            ${itemsHtml}
          </ul>
          ${order.notes ? `<div style="font-size:0.78rem; background:rgba(199,123,67,0.1); color:var(--accent-strong); padding:6px 10px; border-radius:8px; margin-bottom:10px;">📝 <em>${order.notes}</em></div>` : ''}
          ${order.total ? `<div class="order-total-badge" style="margin-bottom:12px;">Total: ${formatMoney(order.total)}</div>` : ''}
          ${actionBtn}
        </article>
      `;
    })
    .join('');
}

async function advanceOrderStatus(orderId, nextStatus) {
  if (db) {
    try {
      await db.collection('orders').doc(orderId).update({ status: nextStatus });
      showToast(`Comanda actualizada a: ${nextStatus}`, 'success');
      return;
    } catch (err) {
      console.warn('Error al actualizar Firestore, aplicando en memoria:', err);
    }
  }

  // Fallback en memoria para demo
  const target = orders.find((o) => o.id === orderId);
  if (target) {
    target.status = nextStatus;
    renderOrders();
    showToast(`Comanda actualizada a: ${nextStatus}`, 'success');
  }
}

// Delegación de eventos en el contenedor de órdenes
ordersContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-status');
  if (!btn) return;

  const orderId = btn.dataset.orderId;
  const nextStatus = btn.dataset.nextStatus;
  if (orderId && nextStatus) {
    advanceOrderStatus(orderId, nextStatus);
  }
});

// Pestañas de filtrado
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    currentFilter = tab.dataset.kitchenFilter;
    renderOrders();
  });
});

// Carga y suscripción en tiempo real (Firestore)
function initKitchen() {
  if (db) {
    db.collection('orders')
      .orderBy('createdAt', 'desc')
      .onSnapshot(
        (snapshot) => {
          if (!snapshot.empty) {
            orders = snapshot.docs.map((doc) => {
              const data = doc.data();
              return {
                id: doc.id,
                orderRef: data.orderRef || doc.id.substring(0, 6).toUpperCase(),
                customerName: data.customerName || '',
                table: data.table || (data.orderType === 'delivery' ? 'Delivery' : 'WhatsApp'),
                paymentMethod: data.paymentMethod || '',
                notes: data.notes || '',
                time: data.createdAt
                  ? new Date(data.createdAt.toDate()).toLocaleTimeString('es-ES', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })
                  : 'Ahora',
                status: data.status || 'Pendiente',
                total: data.total || 0,
                items: Array.isArray(data.items) ? data.items : []
              };
            });
            renderOrders();
            return;
          }
          // Si está vacío, cargar demo
          orders = [...demoOrders];
          renderOrders();
        },
        (error) => {
          console.warn('No se pudo conectar a Firestore en vivo, usando datos demo:', error);
          orders = [...demoOrders];
          renderOrders();
        }
      );
  } else {
    // Modo demo cuando Firebase no tiene credenciales válidas
    orders = [...demoOrders];
    renderOrders();
  }
}

initKitchen();
