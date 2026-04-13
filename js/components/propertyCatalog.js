import { fetchProperties } from '../api/tokko.js';

export async function renderPropertyCatalog(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `<div class="text-center py-20"><div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#F0C704]"></div><p>Cargando propiedades...</p></div>`;

  try {
    const properties = await fetchProperties();
    renderCatalog(container, properties);
  } catch (error) {
    console.error(error);
    container.innerHTML = `<div class="text-center py-20 text-red-600">Error al cargar propiedades. Intente más tarde.</div>`;
  }
}

function renderCatalog(container, properties) {
  container.innerHTML = `
    <section id="propiedades" class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Catálogo de Propiedades</h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto mb-8">Propiedades verificadas con datos actualizados en tiempo real</p>
          <div class="flex flex-wrap justify-center gap-4" id="filter-buttons">
            <button data-filter="all" class="filter-btn px-6 py-2 rounded-full bg-[#F0C704] text-gray-900 font-semibold">Todas</button>
            <button data-filter="Venta" class="filter-btn px-6 py-2 rounded-full bg-gray-200 text-gray-700 hover:bg-[#F0C704]/60">En Venta</button>
            <button data-filter="Renta" class="filter-btn px-6 py-2 rounded-full bg-gray-200 text-gray-700 hover:bg-[#F0C704]/60">En Renta</button>
          </div>
        </div>
        <div id="properties-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"></div>
        <div class="mt-16 text-center">
          <button id="verTodasBtn" class="bg-[#F0C704] hover:bg-[#D4B003] text-gray-900 font-semibold px-8 py-3 rounded-lg">Ver todas las propiedades</button>
        </div>
      </div>
    </section>
  `;

  const gridContainer = container.querySelector('#properties-grid');
  let currentFilter = "all";

  function renderGrid(filter) {
    const filtered = filter === "all" ? properties : properties.filter(p => p.operation_type === filter);
    gridContainer.innerHTML = filtered.map(prop => createPropertyCard(prop)).join('');
    if (window.lucide) window.lucide.createIcons();
    attachFavoriteEvents();
    attachModalEvents(properties);
  }

  renderGrid(currentFilter);

  const filterBtns = container.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.getAttribute('data-filter');
      renderGrid(currentFilter);
      filterBtns.forEach(b => b.classList.remove('bg-[#F0C704]', 'text-gray-900', 'font-semibold'));
      btn.classList.add('bg-[#F0C704]', 'text-gray-900', 'font-semibold');
    });
  });

  // Botón "Ver todas las propiedades"
  const verTodasBtn = document.getElementById('verTodasBtn');
  if (verTodasBtn) {
    verTodasBtn.addEventListener('click', () => {
      document.getElementById('propiedades').scrollIntoView({ behavior: 'smooth' });
    });
  }
}

function createPropertyCard(prop) {
  const typeClass = prop.operation_type === 'Venta' ? 'bg-green-600' : 'bg-[#F0C704]';
  const priceFormatted = prop.price === 0 ? 'Precio bajo consulta' : new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(prop.price);
  const hasVirtualTour = prop.hasVirtualTour && prop.embedUrl;
  const shortDesc = prop.description ? prop.description.substring(0, 100) + (prop.description.length > 100 ? '...' : '') : '';
  
  return `
    <div class="bg-white rounded-xl overflow-hidden shadow-lg property-card transition-all flex flex-col h-full">
      <div class="relative h-56 overflow-hidden">
        <img src="${prop.cover_image}" class="w-full h-full object-cover" alt="${prop.title}">
        <div class="absolute top-3 left-3 px-3 py-1 rounded-full text-sm font-semibold ${typeClass} text-gray-900">${prop.operation_type}</div>
        <button class="absolute bottom-3 right-3 bg-white/90 p-2 rounded-full favorite-btn" data-id="${prop.id}"><i data-lucide="heart" class="w-5 h-5 text-gray-700 favorite-icon-${prop.id}"></i></button>
      </div>
      <div class="p-5 flex flex-col flex-grow">
        <h3 class="text-xl font-semibold mb-1">${prop.title}</h3>
        <div class="flex items-center text-gray-500 text-sm mb-3"><i data-lucide="map-pin" class="w-4 h-4 mr-1"></i>${prop.location}</div>
        <div class="flex gap-4 border-t border-b py-3 mb-3 text-gray-600 text-sm">
          ${prop.bedrooms ? `<div class="flex items-center gap-1"><i data-lucide="bed" class="w-4 h-4"></i>${prop.bedrooms}</div>` : ''}
          ${prop.bathrooms ? `<div class="flex items-center gap-1"><i data-lucide="bath" class="w-4 h-4"></i>${prop.bathrooms}</div>` : ''}
          ${prop.area ? `<div class="flex items-center gap-1"><i data-lucide="square" class="w-4 h-4"></i>${prop.area} m²</div>` : ''}
        </div>
        ${shortDesc ? `<p class="text-gray-600 text-sm mb-3">${shortDesc}</p>` : ''}
        <div class="flex justify-between items-center mt-auto">
          <span class="text-2xl font-bold text-[#F0C704]">${priceFormatted}</span>
          <button class="detail-btn px-4 py-2 border border-gray-300 rounded-lg hover:border-[#F0C704] hover:text-[#F0C704] transition" data-id="${prop.id}">Ver detalles</button>
        </div>
        ${hasVirtualTour ? `
          <div class="mt-4 pt-4 border-t flex justify-between items-center">
            <div class="flex items-center text-sm text-[#F0C704] gap-1">
              <i data-lucide="maximize-2" class="w-4 h-4"></i>
              <span class="font-medium">Recorrido 3D</span>
            </div>
            <button class="view-3d-btn text-xs bg-[#F0C704]/20 hover:bg-[#F0C704] text-gray-800 px-3 py-1 rounded-full transition" data-embed="${prop.embedUrl}">Ver modelo 3D</button>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function attachFavoriteEvents() {
  document.querySelectorAll('.favorite-btn').forEach(btn => {
    btn.removeEventListener('click', handleFavoriteClick);
    btn.addEventListener('click', handleFavoriteClick);
  });
}

function handleFavoriteClick(e) {
  e.stopPropagation();
  const id = this.getAttribute('data-id');
  const icon = document.querySelector(`.favorite-icon-${id}`);
  if (icon.classList.contains('fill-red-500')) {
    icon.classList.remove('fill-red-500', 'text-red-500');
  } else {
    icon.classList.add('fill-red-500', 'text-red-500');
  }
}

function attachModalEvents(properties) {
  // Modal 3D
  const modal3d = document.getElementById('modal3d');
  const close3d = modal3d.querySelector('.modal-close');
  const iframeContainer = document.getElementById('modal-iframe-container');
  
  const viewButtons = document.querySelectorAll('.view-3d-btn');
  viewButtons.forEach(btn => {
    btn.removeEventListener('click', handle3DOpen);
    btn.addEventListener('click', handle3DOpen);
  });
  
  function handle3DOpen(e) {
    const embedUrl = this.getAttribute('data-embed');
    if (!embedUrl) return;
    iframeContainer.innerHTML = '';
    const iframe = document.createElement('iframe');
    iframe.src = embedUrl;
    iframe.width = '100%';
    iframe.height = '100%';
    iframe.style.border = 'none';
    iframe.allow = 'autoplay; fullscreen; xr-spatial-tracking';
    iframe.allowFullscreen = true;
    iframeContainer.appendChild(iframe);
    modal3d.style.display = 'flex';
  }
  
  close3d.onclick = () => {
    modal3d.style.display = 'none';
    iframeContainer.innerHTML = '';
  };
  window.onclick = (event) => {
    if (event.target === modal3d) {
      modal3d.style.display = 'none';
      iframeContainer.innerHTML = '';
    }
  };
  
  // Modal Detalles
  const modalDetail = document.getElementById('modal-detail');
  const closeDetail = modalDetail.querySelector('.detail-close');
  const detailContent = document.getElementById('detail-content');
  
  const detailButtons = document.querySelectorAll('.detail-btn');
  detailButtons.forEach(btn => {
    btn.removeEventListener('click', handleDetailOpen);
    btn.addEventListener('click', handleDetailOpen);
  });
  
  function handleDetailOpen(e) {
    const propId = parseInt(this.getAttribute('data-id'));
    const property = properties.find(p => p.id === propId);
    if (!property) return;
    
    const priceFormatted = property.price === 0 ? 'Precio bajo consulta' : new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(property.price);
    const hasEmbed = property.hasVirtualTour && property.embedUrl;
    
    detailContent.innerHTML = `
      <div class="flex justify-between items-start mb-4">
        <h2 class="text-2xl font-bold text-gray-900">${property.title}</h2>
        <span class="text-xl font-bold text-[#F0C704]">${priceFormatted}</span>
      </div>
      <div class="mb-4 flex items-center text-gray-600"><i data-lucide="map-pin" class="w-5 h-5 mr-1"></i>${property.location}</div>
      <div class="grid grid-cols-3 gap-4 mb-4 text-center">
        <div class="bg-gray-100 p-2 rounded"><i data-lucide="bed" class="w-5 h-5 inline mr-1"></i> ${property.bedrooms} Hab.</div>
        <div class="bg-gray-100 p-2 rounded"><i data-lucide="bath" class="w-5 h-5 inline mr-1"></i> ${property.bathrooms} Baños</div>
        <div class="bg-gray-100 p-2 rounded"><i data-lucide="square" class="w-5 h-5 inline mr-1"></i> ${property.area} m²</div>
      </div>
      <div class="mb-4">
        <h3 class="font-semibold text-lg mb-2">Descripción</h3>
        <p class="text-gray-700">${property.description}</p>
      </div>
      ${hasEmbed ? `
        <div class="mb-4">
          <h3 class="font-semibold text-lg mb-2">Recorrido Virtual 3D</h3>
          <div class="embed-container">
            <iframe src="${property.embedUrl}" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share></iframe>
          </div>
        </div>
      ` : ''}
      <div class="flex justify-between mt-4">
        <a href="https://wa.me/5214777794526?text=Hola!%20Estoy%20interesado%20en%20${encodeURIComponent(property.title)}%20de%20${encodeURIComponent(property.location)}" target="_blank" class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"><i data-lucide="message-circle" class="w-5 h-5"></i> Contactar por WhatsApp</a>
        <button class="detail-close bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-lg">Cerrar</button>
      </div>
    `;
    lucide.createIcons();
    modalDetail.style.display = 'flex';
    
    const newCloseBtn = detailContent.querySelector('.detail-close');
    if (newCloseBtn) {
      newCloseBtn.addEventListener('click', () => {
        modalDetail.style.display = 'none';
      });
    }
  }
  
  closeDetail.onclick = () => {
    modalDetail.style.display = 'none';
  };
  window.onclick = (event) => {
    if (event.target === modalDetail) {
      modalDetail.style.display = 'none';
    }
  };
}