const defaultMenuItems = [
  {
    id: 1,
    name: 'Entremet Lo Nuestro Café',
    price: 5.0,
    description: 'Este entremet deslumbra con un elegante brillo espejo marmoleado, revelando una intensa mousse de chocolate bitter y Ron Santa Teresa sobre un corazón vibrante de maracuyá y un crumble de cacao.',
    category: 'postres',
    tag: 'Popular',
    image: 'imagenes/entremes.jpg'
  },
  {
    id: 2,
    name: 'Torta Matilda con Crema de Parchita',
    price: 6.0,
    description: 'Exquisita creación artesanal con bizcocho húmedo de cacao y chocolate bitter, que fusiona un untuoso ganache con capas de suave crema de maracuyá, logrando un contraste perfecto y sofisticado.',
    category: 'postres',
    tag: 'Nuevo',
    image: 'imagenes/cuchareable-chocolate.jpg'
  },
  {
    id: 3,
    name: 'Sinfonía de Maracuyá',
    price: 5.0,
    description: 'El Cuchareable de Maracuyá es un postre cautivador que presenta una base crujiente de galleta, coronada por un ligero mousse de maracuyá elaborado con pulpa natural y una brillante gelificación que resalta toda la intensidad cítrica y fresca de la fruta.',
    category: 'postres',
    tag: 'Favorito',
    image: 'imagenes/parchita.jpg'
  },
  {
    id: 4,
    name: 'Cuchareable de Oreo',
    price: 5.70,
    description: 'El Cuchareable de Oreo es un postre irresistible que combina una base crocante de Oreo, intercalando capas de suave crema de Oreo y ganache de chocolate bitter, culminando con un baño de chocolate y el toque final de una porción de galleta.',
    category: 'postres',
    tag: 'Especial',
    image: 'imagenes/oreo.jpg?v=2'
  },
  {
    id: 5,
    name: 'Tiramisú de 12 Onzas',
    price: 8.00,
    description: 'Nuestro tiramisú fusiona soletillas humedecidas en espresso con una infusión exclusiva de Ron Santa Teresa y una crema suave, coronada con cacao alcalino 100% venezolano.',
    category: 'postres',
    tag: 'Clásico',
    image: 'imagenes/tiramisu-12oz.jpg?v=2'
  },
  {
    id: 11,
    name: 'Tiramisú de 9 Onzas',
    price: 6.50,
    description: 'Nuestro tiramisú fusiona soletillas humedecidas en espresso con una infusión exclusiva de Ron Santa Teresa y una crema suave, coronada con cacao alcalino 100% venezolano.',
    category: 'postres',
    tag: 'Popular',
    image: 'imagenes/tiramisu-9oz.jpg?v=3'
  },
  {
    id: 6,
    name: 'Espresso',
    price: 1.00,
    description: 'Extracción pura y concentrada de café de especialidad con crema dorada.',
    category: 'cafes',
    tag: 'Clásico',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=500&q=75'
  },
  {
    id: 8,
    name: 'Machiato',
    price: 1.50,
    description: 'Espresso intenso cortado con una suave capa de espuma de leche cremosa.',
    category: 'cafes',
    tag: 'Nuevo',
    image: 'https://images.unsplash.com/photo-1557006021-b85faa2bc5e2?auto=format&fit=crop&w=500&q=75'
  },
  {
    id: 10,
    name: 'Café Latte Vainilla Mediano',
    price: 2.50,
    description: 'Espresso suave con leche vaporizada y jarabe artesanal de vainilla dulce (Mediano).',
    category: 'cafes',
    tag: 'Especial',
    image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=500&q=75'
  },
  {
    id: 13,
    name: 'Café Latte Chocolate Mediano',
    price: 2.50,
    description: 'Deliciosa combinación de espresso, leche vaporizada y notas de chocolate bitter (Mediano).',
    category: 'cafes',
    tag: 'Popular',
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=500&q=75'
  },
  {
    id: 12,
    name: 'Café Latte Vainilla Grande',
    price: 3.50,
    description: 'Espresso suave con leche vaporizada y jarabe artesanal de vainilla dulce (Grande).',
    category: 'cafes',
    tag: 'Especial',
    image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=500&q=75'
  },
  {
    id: 14,
    name: 'Café Latte Chocolate Grande',
    price: 3.50,
    description: 'Deliciosa combinación de espresso, leche vaporizada y notas de chocolate bitter (Grande).',
    category: 'cafes',
    tag: 'Popular',
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=500&q=75'
  },
  {
    id: 15,
    name: 'Affogato',
    price: 4.00,
    description: 'Bola de helado artesanal de vainilla bañada con un shot de espresso caliente recién extraído.',
    category: 'cafes',
    tag: 'Favorito',
    image: 'imagenes/affogato.jpg'
  },
  {
    id: 16,
    name: 'Agua',
    price: 1.00,
    description: 'Agua mineral embotellada refrescante, servida fría o al natural.',
    category: 'cafes',
    tag: 'Bebida',
    image: 'imagenes/agua.jpg'
  }
];

// Gestión de Persistencia y Artículos Personalizados
const STORAGE_CUSTOM_KEY = 'lo_nuestro_custom_menu_items';
const STORAGE_DELETED_KEY = 'lo_nuestro_deleted_menu_ids';

function getStoredCustomItems() {
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOM_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function getStoredDeletedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_DELETED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function getAllMenuItems() {
  const custom = getStoredCustomItems();
  const deleted = getStoredDeletedIds();

  // Filtrar base eliminados
  let list = defaultMenuItems.filter((item) => !deleted.includes(item.id));

  // Combinar o actualizar con los personalizados
  custom.forEach((cItem) => {
    if (!deleted.includes(cItem.id)) {
      const idx = list.findIndex((it) => it.id === cItem.id);
      if (idx >= 0) {
        list[idx] = cItem;
      } else {
        list.push(cItem);
      }
    }
  });

  return list;
}

function saveCustomItem(newItem) {
  const custom = getStoredCustomItems();
  const idx = custom.findIndex((it) => it.id === newItem.id);
  if (idx >= 0) {
    custom[idx] = newItem;
  } else {
    custom.push(newItem);
  }
  localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(custom));

  let deleted = getStoredDeletedIds();
  if (deleted.includes(newItem.id)) {
    deleted = deleted.filter((id) => id !== newItem.id);
    localStorage.setItem(STORAGE_DELETED_KEY, JSON.stringify(deleted));
  }

  if (window.db) {
    try {
      window.db.collection('custom_menu_items').doc(String(newItem.id)).set(newItem).catch(console.warn);
    } catch (e) {}
  }

  menuItems = getAllMenuItems();
  syncCategoryTabs();
  if (typeof renderMenu === 'function' && menuGrid) {
    const activeTab = document.querySelector('.category-tabs .tab.active');
    renderMenu(activeTab ? activeTab.dataset.category : 'todos');
  }
  return newItem;
}

function deleteMenuItem(itemId) {
  let custom = getStoredCustomItems();
  custom = custom.filter((it) => it.id !== itemId);
  localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(custom));

  const deleted = getStoredDeletedIds();
  if (!deleted.includes(itemId)) {
    deleted.push(itemId);
    localStorage.setItem(STORAGE_DELETED_KEY, JSON.stringify(deleted));
  }

  if (window.db) {
    try {
      window.db.collection('custom_menu_items').doc(String(itemId)).delete().catch(console.warn);
    } catch (e) {}
  }

  menuItems = getAllMenuItems();
  syncCategoryTabs();
  if (typeof renderMenu === 'function' && menuGrid) {
    const activeTab = document.querySelector('.category-tabs .tab.active');
    renderMenu(activeTab ? activeTab.dataset.category : 'todos');
  }
}

let menuItems = getAllMenuItems();

const cart = [];

// Elementos DOM
const menuGrid = document.getElementById('menuGrid');
const cartItems = document.getElementById('cartItems');
const subtotalEl = document.getElementById('subtotal');
const serviceFeeEl = document.getElementById('serviceFee');
const totalEl = document.getElementById('total');
const itemCountEl = document.getElementById('itemCount');
const tabs = document.querySelectorAll('.tab');
const checkoutButton = document.getElementById('checkoutBtn');
const orderPill = document.querySelector('.order-pill');
const toastContainer = document.getElementById('toastContainer');
const tableInput = document.getElementById('tableInput');
const headerWhatsappBtn = document.getElementById('headerWhatsappBtn');
const floatingWhatsappBtn = document.getElementById('floatingWhatsappBtn');

// Elementos del Modal de Pedido
const orderModal = document.getElementById('orderModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalOrderItems = document.getElementById('modalOrderItems');
const modalOrderTotal = document.getElementById('modalOrderTotal');
const orderForm = document.getElementById('orderForm');
const customerNameInput = document.getElementById('customerName');
const orderTypeRadios = document.querySelectorAll('input[name="orderType"]');
const tableFieldWrap = document.getElementById('tableFieldWrap');
const modalTableInput = document.getElementById('modalTableInput');
const addressFieldWrap = document.getElementById('addressFieldWrap');
const modalAddressInput = document.getElementById('modalAddressInput');
const paymentMethodSelect = document.getElementById('paymentMethod');
const orderNotesInput = document.getElementById('orderNotes');

// Teléfono de WhatsApp oficial
const whatsappPhone = '584242607471';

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
    window.db = db;

    // Sincronizar catálogo desde Firestore en tiempo real
    db.collection('custom_menu_items').onSnapshot(
      (snapshot) => {
        let changed = false;
        const custom = getStoredCustomItems();
        snapshot.docChanges().forEach((change) => {
          const item = change.doc.data();
          if (change.type === 'added' || change.type === 'modified') {
            const idx = custom.findIndex((it) => it.id === item.id);
            if (idx >= 0) {
              custom[idx] = item;
            } else {
              custom.push(item);
            }
            changed = true;
          } else if (change.type === 'removed') {
            const idx = custom.findIndex((it) => it.id === item.id);
            if (idx >= 0) {
              custom.splice(idx, 1);
              changed = true;
            }
          }
        });
        if (changed) {
          localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(custom));
          menuItems = getAllMenuItems();
          syncCategoryTabs();
          if (typeof renderMenu === 'function' && menuGrid) {
            const activeTab = document.querySelector('.category-tabs .tab.active');
            renderMenu(activeTab ? activeTab.dataset.category : 'todos');
          }
        }
      },
      (err) => {
        console.warn('Colección custom_menu_items en Firestore no activa:', err?.message || err);
      }
    );
  } catch (error) {
    console.warn('Firebase no inicializado:', error);
  }
}

// Utilidades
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

  // Animación de entrada
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // Animación de salida
  setTimeout(() => {
    toast.classList.remove('show');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, 2600);
}

let searchQuery = '';

function getFilteredItems(category) {
  let list = category === 'todos' ? menuItems : menuItems.filter((item) => item.category === category);
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    list = list.filter((item) => 
      item.name.toLowerCase().includes(q) || 
      item.description.toLowerCase().includes(q) || 
      (item.tag && item.tag.toLowerCase().includes(q))
    );
  }
  return list;
}

// Renderizado del Menú (Imágenes optimizadas + lazy loading)
function renderMenu(category = 'todos') {
  if (!menuGrid) return;
  const items = getFilteredItems(category);

  if (items.length === 0) {
    menuGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px 16px; color: var(--muted); background: rgba(255,255,255,0.4); border-radius: 20px; border: 1.5px dashed var(--line);">
        <p style="font-size: 1.15rem; font-weight: 700; color: var(--primary); margin: 0 0 6px;">🔍 No encontramos productos</p>
        <p style="margin: 0; font-size: 0.9rem;">Prueba con otra palabra o revisa otra categoría.</p>
      </div>
    `;
    return;
  }

  menuGrid.innerHTML = items
    .map(
      (item) => `
      <article class="product-card">
        <img 
          class="product-image" 
          src="${item.image}" 
          alt="${item.name}" 
          loading="lazy" 
          decoding="async" 
          width="400" 
          height="180" 
          onerror="this.src='logo.jpg'"
        />
        <div class="product-body">
          <div class="product-top">
            <h3 class="product-name">${item.name}</h3>
            <span class="product-price">${formatMoney(item.price)}</span>
          </div>
          <p class="product-description">${item.description}</p>
          <div class="product-footer">
            <span class="product-tag">${item.tag || 'Especial'}</span>
            <button class="add-btn" type="button" data-id="${item.id}">Agregar</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

// Lógica de Carrito
function addToCart(productId) {
  const item = menuItems.find((product) => product.id === productId);
  if (!item) return;

  const existing = cart.find((entry) => entry.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  renderCart();
  showToast(`¡${item.name} añadido!`, 'success');
}

function updateQuantity(productId, change) {
  const index = cart.findIndex((entry) => entry.id === productId);
  if (index === -1) return;

  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  renderCart();
}

function renderCart() {
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-state">Aún no has agregado productos.</p>';
    itemCountEl.textContent = '0';
    subtotalEl.textContent = formatMoney(0);
    serviceFeeEl.textContent = formatMoney(0);
    totalEl.textContent = formatMoney(0);
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (entry) => `
        <div class="cart-item">
          <div class="cart-itemInfo">
            <strong>${entry.name}</strong>
            <span>${formatMoney(entry.price)} c/u</span>
            <div class="quantity-control">
              <button class="qty-btn" type="button" data-action="decrease" data-id="${entry.id}" aria-label="Disminuir cantidad">-</button>
              <span>${entry.quantity}</span>
              <button class="qty-btn" type="button" data-action="increase" data-id="${entry.id}" aria-label="Aumentar cantidad">+</button>
            </div>
          </div>
          <strong>${formatMoney(entry.price * entry.quantity)}</strong>
        </div>
      `
    )
    .join('');

  const subtotal = cart.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);
  const serviceFee = subtotal * 0.1;
  const total = subtotal + serviceFee;
  const totalCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  if (itemCountEl) itemCountEl.textContent = String(totalCount);
  if (subtotalEl) subtotalEl.textContent = formatMoney(subtotal);
  if (serviceFeeEl) serviceFeeEl.textContent = formatMoney(serviceFee);
  if (totalEl) totalEl.textContent = formatMoney(total);

  // Actualizar botón flotante de pedido
  const floatingCartBadge = document.getElementById('floatingCartBadge');
  const floatingCartTotal = document.getElementById('floatingCartTotal');
  const floatingCartBtn = document.getElementById('floatingCartBtn');
  if (floatingCartBadge) floatingCartBadge.textContent = String(totalCount);
  if (floatingCartTotal) floatingCartTotal.textContent = formatMoney(total);
  if (floatingCartBtn) {
    floatingCartBtn.classList.remove('bump');
    void floatingCartBtn.offsetWidth; // Forzar reflow
    floatingCartBtn.classList.add('bump');
  }
}

// Abrir WhatsApp directo o abrir modal según estado del carrito
function openWhatsAppAction() {
  if (cart.length > 0) {
    openOrderModal();
  } else {
    // Si no ha añadido productos, abrir chat directo para consultar o pedir
    const defaultText = encodeURIComponent('¡Hola Lo Nuestro Café! Me gustaría hacer un pedido o consultar el menú.');
    const directUrl = `https://api.whatsapp.com/send?phone=${whatsappPhone}&text=${defaultText}`;
    const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = directUrl;
    } else {
      const win = window.open(directUrl, '_blank');
      if (!win) window.location.href = directUrl;
    }
  }
}

// Control del Modal de Pedido
function openOrderModal() {
  if (!cart.length) {
    showToast('Agrega al menos un producto a tu pedido antes de confirmar.', 'warning');
    const menuSection = document.querySelector('.category-tabs') || menuGrid;
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return;
  }

  // Renderizar resumen en el modal
  if (modalOrderItems) {
    modalOrderItems.innerHTML = cart
      .map(
        (entry) => `
        <div class="modal-item-row">
          <span><strong>${entry.quantity}x</strong> ${entry.name}</span>
          <span>${formatMoney(entry.price * entry.quantity)}</span>
        </div>
      `
      )
      .join('');
  }

  const subtotal = cart.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);
  const serviceFee = subtotal * 0.1;
  const total = subtotal + serviceFee;

  if (modalOrderTotal) {
    modalOrderTotal.textContent = formatMoney(total);
  }

  // Sincronizar mesa desde el input principal si existe
  if (modalTableInput && tableInput && tableInput.value.trim()) {
    modalTableInput.value = tableInput.value.trim();
  }

  if (orderModal) {
    orderModal.classList.add('open');
    orderModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
}

function closeOrderModal() {
  if (orderModal) {
    orderModal.classList.remove('open');
    orderModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

// Envío y Procesamiento del Formulario de Pedido a WhatsApp
function handleOrderFormSubmit(e) {
  e.preventDefault();

  if (!cart.length) {
    showToast('El pedido está vacío.', 'warning');
    closeOrderModal();
    return;
  }

  const customerName = customerNameInput && customerNameInput.value.trim() ? customerNameInput.value.trim() : 'Cliente';
  const selectedTypeEl = document.querySelector('input[name="orderType"]:checked');
  const orderType = selectedTypeEl ? selectedTypeEl.value : 'mesa';
  
  let orderTypeLabel = 'En Mesa / Local';
  let locationDetail = '';

  if (orderType === 'mesa') {
    orderTypeLabel = '🍽️ Consumo en Mesa / Local';
    locationDetail = modalTableInput && modalTableInput.value.trim() ? modalTableInput.value.trim() : (tableInput && tableInput.value.trim() ? tableInput.value.trim() : 'Mesa General');
  } else if (orderType === 'llevar') {
    orderTypeLabel = '🛍️ Para Llevar / Pick Up';
    locationDetail = 'Retiro en Barra';
  } else if (orderType === 'delivery') {
    orderTypeLabel = '🛵 Servicio de Delivery';
    locationDetail = modalAddressInput && modalAddressInput.value.trim() ? modalAddressInput.value.trim() : 'Dirección por confirmar';
  }

  const paymentMethod = paymentMethodSelect ? paymentMethodSelect.value : 'Pago Móvil';
  const notes = orderNotesInput ? orderNotesInput.value.trim() : '';

  const subtotal = cart.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);
  const serviceFee = subtotal * 0.1;
  const total = subtotal + serviceFee;
  const orderRef = `LNC-${Math.floor(1000 + Math.random() * 9000)}`;

  // Lista detallada de productos
  const itemsListText = cart
    .map((entry) => `• ${entry.quantity}x ${entry.name} (${formatMoney(entry.price * entry.quantity)})`)
    .join('\n');

  // Construcción del mensaje de WhatsApp estructurado y profesional
  let whatsappMsg = 
    `☕ *LO NUESTRO CAFÉ - NUEVO PEDIDO #${orderRef}*\n` +
    `━━━━━━━━━━━━━━━━━━━\n` +
    `👤 *Cliente:* ${customerName}\n` +
    `📍 *Tipo:* ${orderTypeLabel}\n` +
    `📌 *Ubicación:* ${locationDetail}\n` +
    `💳 *Método de Pago:* ${paymentMethod}\n`;

  if (notes) {
    whatsappMsg += `📝 *Notas:* ${notes}\n`;
  }

  whatsappMsg += 
    `━━━━━━━━━━━━━━━━━━━\n` +
    `📋 *DETALLE DEL PEDIDO:*\n` +
    `${itemsListText}\n\n` +
    `━━━━━━━━━━━━━━━━━━━\n` +
    `Subtotal: ${formatMoney(subtotal)}\n` +
    `Servicio: ${formatMoney(serviceFee)}\n` +
    `💰 *TOTAL A PAGAR: ${formatMoney(total)}*\n` +
    `━━━━━━━━━━━━━━━━━━━\n` +
    `¡Hola! Acabo de generar mi orden a través del Menú Digital. Por favor confirmen mi pedido. ¡Muchas gracias!`;

  // Guardar en Firestore para panel de cocina en tiempo real
  if (db) {
    db.collection('orders')
      .add({
        orderRef,
        customerName,
        orderType,
        table: locationDetail,
        paymentMethod,
        notes,
        items: cart.map((entry) => ({ name: entry.name, quantity: entry.quantity, price: entry.price })),
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        status: 'Pendiente',
        total
      })
      .catch((err) => {
        console.warn('No se pudo guardar la orden en Firestore:', err);
      });
  }

  // Abrir WhatsApp con el pedido listo (compatible 100% móvil y desktop)
  const encodedText = encodeURIComponent(whatsappMsg);
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappPhone}&text=${encodedText}`;
  const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  
  if (isMobile) {
    window.location.href = whatsappUrl;
  } else {
    const win = window.open(whatsappUrl, '_blank');
    if (!win) {
      window.location.href = whatsappUrl;
    }
  }

  showToast(`¡Pedido #${orderRef} enviado a WhatsApp!`, 'success');
  
  // Limpiar carrito y cerrar modal
  cart.length = 0;
  renderCart();
  closeOrderModal();
}

function syncCategoryTabs() {
  const tabsContainer = document.querySelector('.category-tabs');
  if (!tabsContainer) return;

  const currentCategories = new Set(menuItems.map((item) => item.category));
  currentCategories.forEach((cat) => {
    if (!cat) return;
    const exists = tabsContainer.querySelector(`[data-category="${cat}"]`);
    if (!exists) {
      const btn = document.createElement('button');
      btn.className = 'tab';
      btn.type = 'button';
      btn.dataset.category = cat;
      btn.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach((item) => item.classList.remove('active'));
        btn.classList.add('active');
        renderMenu(cat);
      });
      tabsContainer.appendChild(btn);
    }
  });
}

// Inicializar mesa desde URL si está presente (?mesa=3 o ?table=Mesa 1)
function initTableFromUrl() {
  const urlParams = new URLSearchParams(window.location.search);
  const tableVal = urlParams.get('mesa') || urlParams.get('table');
  if (tableVal) {
    if (tableInput) tableInput.value = tableVal;
    if (modalTableInput) modalTableInput.value = tableVal;
    showToast(`📍 Menú iniciado para: ${tableVal}`, 'info');
  }
}

// Delegación de eventos para catálogo de menú
if (menuGrid) {
  menuGrid.addEventListener('click', (e) => {
    const button = e.target.closest('.add-btn');
    if (!button) return;
    const productId = Number(button.dataset.id);
    addToCart(productId);
  });
}

if (cartItems) {
  cartItems.addEventListener('click', (e) => {
    const button = e.target.closest('.qty-btn');
    if (!button) return;
    const productId = Number(button.dataset.id);
    const action = button.dataset.action;
    updateQuantity(productId, action === 'increase' ? 1 : -1);
  });
}

// Pestañas de categorías
if (tabs && tabs.length) {
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((item) => item.classList.remove('active'));
      tab.classList.add('active');
      renderMenu(tab.dataset.category);
    });
  });
}

// Barra de búsqueda en tiempo real
const menuSearchInput = document.getElementById('menuSearchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');

if (menuSearchInput) {
  menuSearchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    if (clearSearchBtn) {
      clearSearchBtn.style.display = searchQuery ? 'inline-block' : 'none';
    }
    const activeTab = document.querySelector('.category-tabs .tab.active');
    renderMenu(activeTab ? activeTab.dataset.category : 'todos');
  });
}

if (clearSearchBtn) {
  clearSearchBtn.addEventListener('click', () => {
    searchQuery = '';
    if (menuSearchInput) {
      menuSearchInput.value = '';
      menuSearchInput.focus();
    }
    clearSearchBtn.style.display = 'none';
    const activeTab = document.querySelector('.category-tabs .tab.active');
    renderMenu(activeTab ? activeTab.dataset.category : 'todos');
  });
}

// Botón flotante del carrito
const floatingCartBtnEl = document.getElementById('floatingCartBtn');
if (floatingCartBtnEl) {
  floatingCartBtnEl.addEventListener('click', () => {
    const orderCard = document.querySelector('.order-card');
    if (orderCard) {
      orderCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

// Botón "Ver pedido"
if (orderPill) {
  orderPill.addEventListener('click', () => {
    const orderCard = document.querySelector('.order-card');
    if (orderCard) {
      orderCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

// Eventos de apertura de modal de WhatsApp y Checkout
if (checkoutButton) {
  checkoutButton.addEventListener('click', openOrderModal);
}
if (headerWhatsappBtn) {
  headerWhatsappBtn.addEventListener('click', openWhatsAppAction);
}
if (floatingWhatsappBtn) {
  floatingWhatsappBtn.addEventListener('click', openWhatsAppAction);
}

// Eventos de cierre de modal
if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', closeOrderModal);
}
if (orderModal) {
  orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) {
      closeOrderModal();
    }
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && orderModal && orderModal.classList.contains('open')) {
    closeOrderModal();
  }
});

// Cambio de tipo de entrega (Mesa / Llevar / Delivery)
if (orderTypeRadios && orderTypeRadios.length) {
  orderTypeRadios.forEach((radio) => {
    radio.addEventListener('change', (e) => {
      const type = e.target.value;
      if (type === 'mesa') {
        if (tableFieldWrap) tableFieldWrap.style.display = 'flex';
        if (addressFieldWrap) addressFieldWrap.style.display = 'none';
      } else if (type === 'delivery') {
        if (tableFieldWrap) tableFieldWrap.style.display = 'none';
        if (addressFieldWrap) addressFieldWrap.style.display = 'flex';
      } else {
        // Llevar
        if (tableFieldWrap) tableFieldWrap.style.display = 'none';
        if (addressFieldWrap) addressFieldWrap.style.display = 'none';
      }
    });
  });
}

// Envío del formulario
if (orderForm) {
  orderForm.addEventListener('submit', handleOrderFormSubmit);
}

// Exponer funciones en window
window.defaultMenuItems = defaultMenuItems;
window.getAllMenuItems = getAllMenuItems;
window.saveCustomItem = saveCustomItem;
window.deleteMenuItem = deleteMenuItem;
window.formatMoney = formatMoney;
window.renderMenu = renderMenu;

// Inicialización
syncCategoryTabs();
if (menuGrid) {
  renderMenu();
}
if (cartItems) {
  renderCart();
}
initTableFromUrl();
