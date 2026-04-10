export function renderHero(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = `
    <section id="inicio" class="relative h-[700px] flex items-center justify-center">
      <div class="absolute inset-0 bg-cover bg-center" style="background-image: url('https://images.unsplash.com/photo-1706808849802-8f876ade0d1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc3MjQxNDc3Mnww&ixlib=rb-4.1.0&q=80&w=1080');">
        <div class="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
      </div>
      <div class="relative z-10 max-w-6xl mx-auto px-4 text-white text-center">
        <div class="inline-flex items-center gap-2 bg-[#F0C704]/90 px-4 py-2 rounded-full mb-4">
          <i data-lucide="trending-up" class="w-4 h-4 text-gray-900"></i>
          <span class="text-sm font-semibold text-gray-900">Inmuebles Estratégicos</span>
        </div>
        <h1 class="text-4xl sm:text-6xl font-bold mb-6">Tu Hogar Ideal<br><span class="text-[#F0C704]">Te Está Esperando</span></h1>
        <p class="text-xl mb-8 text-gray-100 max-w-3xl mx-auto">Propiedades verificadas • Recorridos 3D • Valuación gratuita • Más de 15 años de experiencia</p>
        
        <div class="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-4xl mx-auto">
          <div class="flex flex-col sm:flex-row gap-4">
            <div class="flex-1 relative">
              <i data-lucide="map-pin" class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"></i>
              <input type="text" id="hero-search" placeholder="Ciudad, colonia o nombre de propiedad" class="w-full pl-12 pr-4 h-14 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F0C704] outline-none">
            </div>
            <div class="flex-1">
              <select id="hero-operation" class="w-full h-14 px-4 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-[#F0C704]">
                <option value="">Tipo de operación</option>
                <option value="Venta">Comprar</option>
                <option value="Renta">Rentar</option>
              </select>
            </div>
            <div class="flex-1">
              <select id="hero-type" class="w-full h-14 px-4 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-[#F0C704]">
                <option value="">Tipo de propiedad</option>
                <option value="Casa">Casa</option>
                <option value="Departamento">Departamento</option>
                <option value="Terreno">Terreno</option>
                <option value="Local">Comercial</option>
              </select>
            </div>
            <button id="hero-search-btn" class="h-14 bg-[#F0C704] hover:bg-[#D4B003] px-8 rounded-lg font-semibold text-gray-900 flex items-center gap-2 justify-center">
              <i data-lucide="search" class="w-5 h-5"></i> Buscar
            </button>
          </div>
          <div class="mt-6 flex flex-wrap justify-center gap-4 text-sm text-gray-600">
            <span class="font-medium text-gray-900">Búsquedas populares:</span>
            <button class="popular-search hover:text-[#F0C704]" data-term="Polanco">Polanco</button>
            <button class="popular-search hover:text-[#F0C704]" data-term="Santa Fe">Santa Fe</button>
            <button class="popular-search hover:text-[#F0C704]" data-term="Condesa">Condesa</button>
            <button class="popular-search hover:text-[#F0C704]" data-term="Roma Norte">Roma Norte</button>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto">
          <div class="text-center"><div class="text-3xl font-bold mb-1">500+</div><div class="text-gray-300">Propiedades</div></div>
          <div class="text-center"><div class="text-3xl font-bold mb-1">15+</div><div class="text-gray-300">Años experiencia</div></div>
          <div class="text-center"><div class="text-3xl font-bold mb-1">2,500+</div><div class="text-gray-300">Clientes felices</div></div>
          <div class="text-center"><div class="text-3xl font-bold mb-1">98%</div><div class="text-gray-300">Satisfacción</div></div>
        </div>
      </div>
    </section>
  `;
  
  // Funcionalidad de búsqueda
  const searchBtn = document.getElementById('hero-search-btn');
  const searchInput = document.getElementById('hero-search');
  const operationSelect = document.getElementById('hero-operation');
  const popularButtons = document.querySelectorAll('.popular-search');
  
  function performSearch() {
    const term = searchInput ? searchInput.value.trim() : '';
    const operation = operationSelect ? operationSelect.value : '';
    if (term) {
      // Redirigir a la sección de propiedades y establecer búsqueda
      const propiedadesSection = document.getElementById('propiedades');
      if (propiedadesSection) {
        propiedadesSection.scrollIntoView({ behavior: 'smooth' });
        // Guardar término en sessionStorage para que el catálogo lo capture
        sessionStorage.setItem('searchTerm', term);
        if (operation) sessionStorage.setItem('filterType', operation);
        // Recargar catálogo
        import('./propertyCatalog.js').then(module => {
          module.renderPropertyCatalog('property-catalog');
        });
      }
    } else {
      alert('Por favor ingresa una ubicación o nombre de propiedad');
    }
  }
  
  if (searchBtn) {
    searchBtn.addEventListener('click', performSearch);
  }
  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') performSearch();
    });
  }
  
  popularButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const term = btn.getAttribute('data-term');
      if (searchInput) searchInput.value = term;
      performSearch();
    });
  });
}