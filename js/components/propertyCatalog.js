import { fetchProperties } from '../api/tokko.js';

let allProperties = [];
let currentFilter = 'all';
let currentPage = 1;
const itemsPerPage = 6;
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

function saveFavorites() {
  localStorage.setItem('favorites', JSON.stringify(favorites));
}

export async function renderPropertyCatalog(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `<div class="text-center py-20"><div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#F0C704]"></div><p>Cargando propiedades...</p></div>`;

  try {
    allProperties = await fetchProperties();
    renderCatalog(container);
  } catch (error) {
    console.error(error);
    container.innerHTML = `<div class="text-center py-20 text-red-600">Error al cargar propiedades. Intente más tarde.</div>`;
  }
}

function renderCatalog(container) {
  const filtered = getFilteredProperties();
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  container.innerHTML = `
    <section id="propiedades" class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Catálogo de Propiedades</h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto mb-8">Propiedades verificadas con recorridos 3D interactivos</p>
          
          <!-- Filtros y búsqueda -->
          <div class="flex flex-wrap justify-center gap-4 mb-6">
            <button data-filter="all" class="filter-btn px-6 py-2 rounded-full ${currentFilter === 'all' ? 'bg-[#F0C704] text-gray-900 font-semibold' : 'bg-gray-200 text-gray-700 hover:bg-[#F0C704]/60'}">Todas (${allProperties.length})</button>
            <button data-filter="Venta" class="filter-btn px-6 py-2 rounded-full ${currentFilter === 'Venta' ? 'bg-[#F0C704] text-gray-900 font-semibold' : 'bg-gray-200 text-gray-700 hover:bg-[#F0C704]/60'}">En Venta (${allProperties.filter(p => p.operation_type === 'Venta').length})</button>
            <button data-filter="Renta" class="filter-btn px-6 py-2 rounded-full ${currentFilter === 'Renta' ? 'bg-[#F0C704] text-gray-900 font-semibold' : 'bg-gray-200 text-gray-700 hover:bg-[#F0C704]/60'}">En Renta (${allProperties.filter(p => p.operation_type === 'Renta').length})</button>
          </div>
          
          <!-- Buscador -->
          <div class="max-w-md mx-auto mb-8">
            <div class="relative">
              <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"></i>
              <input type="text" id="search-input" placeholder="Buscar por ciudad, colonia o nombre..." class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F0C704] focus:border-transparent">
            </div>
          </div>
        </div>
        
        <div id="properties-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          ${paginated.map(prop => createPropertyCard(prop)).join('')}
        </div>
        
        ${filtered.length === 0 ? `<div class="text-center py-10 text-gray-500">No se encontraron propiedades con esos criterios.</div>` : ''}
        
        <!-- Paginación -->
        ${totalPages > 1 ? `
          <div class="flex justify-center gap-2 mt-10">
            <button id="prev-page" class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50" ${currentPage === 1 ? 'disabled' : ''}>Anterior</button>
            <span class="px-4 py-2">Página ${currentPage} de ${totalPages}</span>
            <button id="next-page" class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50" ${currentPage === totalPages ? 'disabled' : ''}>Siguiente</button>
          </div>
        ` : ''}
        
        <div class="mt-16 text-center">
          <button id="view-all-btn" class="bg-[#F0C704] hover:bg-[#D4B003] text-gray-900 font-semibold px-8 py-3 rounded-lg">Ver todas las propiedades</button>
        </div>
      </div>
    </section>
  `;

  attachEvents(container);
  if (window.lucide) window.lucide.createIcons();
}

function getFilteredProperties() {
  let filtered = allProperties;
  if (currentFilter !== 'all') {
    filtered = filtered.filter(p => p.operation_type === currentFilter);
  }
  const searchTerm = document.getElementById('search-input')?.value.toLowerCase() || '';
  if (searchTerm) {
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(searchTerm) || 
      p.location.toLowerCase().includes(searchTerm)
    );
  }
  return filtered;
}

function createPropertyCard(prop) {
  const typeClass = prop.operation_type === 'Venta' ? 'bg-green-600' : 'bg-[#F0C704]';
  const priceFormatted = prop.price === 0 ? 'Precio bajo consulta' : new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(prop.price);
  const hasVirtualTour = prop.hasVirtualTour && prop.embedUrl;
  const isFav = favorites.includes(prop.id);
  
  return `
    <div class="bg-white rounded-xl overflow-hidden shadow-lg property-card transition-all flex flex-col h-full">
      <div class="relative h-56 overflow-hidden">
        <img src="${prop.cover_image}" class="w-full h-full object-cover" alt="${prop.title}">
        <div class="absolute top-3 left-3 px-3 py-1 rounded-full text-sm font-semibold ${typeClass} text-gray-900">${prop.operation_type}</div>
        <button class="absolute bottom-3 right-3 bg-white/90 p-2 rounded-full favorite-btn transition hover:scale-110" data-id="${prop.id}">
          <i data-lucide="heart" class="w-5 h-5 ${isFav ? 'fill-red-500 text-red-500' : 'text-gray-700'} favorite-icon-${prop.id}"></i>
        </button>
      </div>
      <div class="p-5 flex flex-col flex-grow">
        <h3 class="text-xl font-semibold mb-1">${prop.title}</h3>
        <div class="flex items-center text-gray-500 text-sm mb-3"><i data-lucide="map-pin" class="w-4 h-4 mr-1"></i>${prop.location}</div>
        <div class="flex gap-4 border-t border-b py-3 mb-3 text-gray-600 text-sm">
          ${prop.bedrooms ? `<div class="flex items-center gap-1"><i data-lucide="bed" class="w-4 h-4"></i>${prop.bedrooms}</div>` : ''}
          ${prop.bathrooms ? `<div class="flex items-center gap-1"><i data-lucide="bath" class="w-4 h-4"></i>${prop.bathrooms}</div>` : ''}
          ${prop.area ? `<div class="flex items-center gap-1"><i data-lucide="square" class="w-4 h-4"></i>${prop.area} m²</div>` : ''}
        </div>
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

function attachEvents(container) {
  // Filtros
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.removeEventListener('click', handleFilter);
    btn.addEventListener('click', handleFilter);
  });
  
  function handleFilter(e) {
    currentFilter = e.target.getAttribute('data-filter');
    currentPage = 1;
    renderCatalog(document.getElementById('property-catalog'));
  }
  
  // Búsqueda en tiempo real
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.removeEventListener('input', handleSearch);
    searchInput.addEventListener('input', handleSearch);
  }
  
  function handleSearch() {
    currentPage = 1;
    renderCatalog(document.getElementById('property-catalog'));
  }
  
  // Paginación
  const prevBtn = document.getElementById('prev-page');
  const nextBtn = document.getElementById('next-page');
  if (prevBtn) {
    prevBtn.removeEventListener('click', handlePrev);
    prevBtn.addEventListener('click', handlePrev);
  }
  if (nextBtn) {
    nextBtn.removeEventListener('click', handleNext);
    nextBtn.addEventListener('click', handleNext);
  }
  
  function handlePrev() {
    if (currentPage > 1) {
      currentPage--;
      renderCatalog(document.getElementById('property-catalog'));
    }
  }
  
  function handleNext() {
    const totalPages = Math.ceil(getFilteredProperties().length / itemsPerPage);
    if (currentPage < totalPages) {
      currentPage++;
      renderCatalog(document.getElementById('property-catalog'));
    }
  }
  
  // Ver todas las propiedades (resetear filtros)
  const viewAllBtn = document.getElementById('view-all-btn');
  if (viewAllBtn) {
    viewAllBtn.removeEventListener('click', handleViewAll);
    viewAllBtn.addEventListener('click', handleViewAll);
  }
  
  function handleViewAll() {
    currentFilter = 'all';
    currentPage = 1;
    if (searchInput) searchInput.value = '';
    renderCatalog(document.getElementById('property-catalog'));
  }
  
  // Favoritos
  document.querySelectorAll('.favorite-btn').forEach(btn => {
    btn.removeEventListener('click', handleFavorite);
    btn.addEventListener('click', handleFavorite);
  });
  
  function handleFavorite(e) {
    e.stopPropagation();
    const id = parseInt(this.getAttribute('data-id'));
    if (favorites.includes(id)) {
      favorites = favorites.filter(favId => favId !== id);
    } else {
      favorites.push(id);
    }
    saveFavorites();
    // Re-renderizar para actualizar iconos
    renderCatalog(document.getElementById('property-catalog'));
  }
  
  // Botones de detalles y 3D se manejan desde propertyCatalog.js original, pero los eventos se asignan después de renderizar
  attachModalEvents();
}

function attachModalEvents() {
  const modal3d = document.getElementById('modal3d');
  const modalDetail = document.getElementById('modal-detail');
  if (!modal3d || !modalDetail) return;
  
  // Modal 3D
  const viewButtons = document.querySelectorAll('.view-3d-btn');
  viewButtons.forEach(btn => {
    btn.removeEventListener('click', handle3DOpen);
    btn.addEventListener('click', handle3DOpen);
  });
  
  function handle3DOpen(e) {
    const embedUrl = this.getAttribute('data-embed');
    if (!embedUrl) return;
    const iframeContainer = document.getElementById('modal-iframe-container');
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
  
  const close3d = modal3d.querySelector('.modal-close');
  close3d.onclick = () => {
    modal3d.style.display = 'none';
    document.getElementById('modal-iframe-container').innerHTML = '';
  };
  
  // Modal Detalles
  const detailButtons = document.querySelectorAll('.detail-btn');
  detailButtons.forEach(btn => {
    btn.removeEventListener('click', handleDetailOpen);
    btn.addEventListener('click', handleDetailOpen);
  });
  
  function handleDetailOpen(e) {
    const propId = parseInt(this.getAttribute('data-id'));
    const property = allProperties.find(p => p.id === propId);
    if (!property) return;
    
    const priceFormatted = property.price === 0 ? 'Precio bajo consulta' : new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(property.price);
    const hasEmbed = property.hasVirtualTour && property.embedUrl;
    const detailContent = document.getElementById('detail-content');
    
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
          <div class="embed-container" style="position:relative; padding-bottom:56.25%; height:0;">
            <iframe src="${property.embedUrl}" frameborder="0" allowfullscreen style="position:absolute; top:0; left:0; width:100%; height:100%;"></iframe>
          </div>
        </div>
      ` : ''}
      <div class="flex justify-between mt-4">
        <a href="https://wa.me/5214778165652?text=Hola!%20Estoy%20interesado%20en%20${encodeURIComponent(property.title)}%20de%20${encodeURIComponent(property.location)}" target="_blank" class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"><i data-lucide="message-circle" class="w-5 h-5"></i> Contactar por WhatsApp</a>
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
  
  const closeDetail = modalDetail.querySelector('.detail-close');
  if (closeDetail) {
    closeDetail.onclick = () => {
      modalDetail.style.display = 'none';
    };
  }
  
  window.onclick = (event) => {
    if (event.target === modal3d) {
      modal3d.style.display = 'none';
      document.getElementById('modal-iframe-container').innerHTML = '';
    }
    if (event.target === modalDetail) {
      modalDetail.style.display = 'none';
    }
  };
}