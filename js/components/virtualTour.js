// js/components/virtualTour.js
export function renderVirtualTour(containerId, embedProps = []) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Filtrar propiedades que tienen tour virtual
  const virtualProps = embedProps.filter(prop => prop.hasVirtualTour && prop.embedUrl);

  if (virtualProps.length === 0) {
    // Si no hay embeds, mostrar el visor Three.js por defecto
    container.innerHTML = `
      <section id="tour-virtual" class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div class="inline-flex items-center gap-2 bg-[#F0C704]/20 rounded-full px-4 py-2 mb-4"><i data-lucide="maximize-2" class="w-4 h-4"></i><span class="text-sm font-semibold">Tecnología 3D WebGL</span></div>
            <h2 class="text-3xl sm:text-4xl font-bold mb-6">Recorridos Virtuales Interactivos</h2>
            <p class="text-lg text-gray-600 mb-8">Explora propiedades desde la comodidad de tu hogar con nuestros recorridos 3D de alta calidad. Navegación en tiempo real sin salir del navegador.</p>
            <div class="space-y-4">
              <div class="flex gap-4"><div class="w-12 h-12 bg-[#F0C704]/20 rounded-lg flex items-center justify-center"><i data-lucide="rotate-cw" class="w-6 h-6 text-[#F0C704]"></i></div><div><h3 class="font-semibold">Vista 360°</h3><p class="text-gray-600">Rota la propiedad en cualquier dirección para ver todos los ángulos</p></div></div>
              <div class="flex gap-4"><div class="w-12 h-12 bg-[#F0C704]/20 rounded-lg flex items-center justify-center"><i data-lucide="zoom-in" class="w-6 h-6 text-[#F0C704]"></i></div><div><h3 class="font-semibold">Zoom Interactivo</h3><p class="text-gray-600">Acércate para ver detalles y acabados de cada espacio</p></div></div>
            </div>
            <div class="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg"><p class="text-sm text-green-800"><strong>💡 Dato:</strong> Los compradores que usan recorridos 3D tienen un 40% más de probabilidades de agendar una visita física.</p></div>
          </div>
          <div>
            <div class="viewer-container" style="aspect-ratio:4/3; background:#eef2ff; border-radius:1.5rem; overflow:hidden;">
              <canvas id="canvas3d" style="width:100%; height:100%; display:block;"></canvas>
            </div>
            <div class="grid grid-cols-3 gap-4 mt-6"><div class="bg-gray-50 p-4 rounded-lg text-center"><p class="text-2xl font-bold text-[#F0C704]">98%</p><p class="text-sm text-gray-600">Satisfacción</p></div><div class="bg-gray-50 p-4 rounded-lg text-center"><p class="text-2xl font-bold text-[#F0C704]">4.8/5</p><p class="text-sm text-gray-600">Calificación</p></div><div class="bg-gray-50 p-4 rounded-lg text-center"><p class="text-2xl font-bold text-[#F0C704]">24/7</p><p class="text-sm text-gray-600">Disponible</p></div></div>
          </div>
        </div>
      </section>
    `;
    // Inicializar Three.js
    import('./threeViewer.js').then(module => module.initThreeViewer());
    return;
  }

  // Construir la cuadrícula de embeds
  const embedGrid = virtualProps.map(prop => `
    <div class="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-105">
      <div class="relative" style="padding-bottom: 56.25%; height: 0;">
        <iframe 
          src="${prop.embedUrl}" 
          frameborder="0" 
          allowfullscreen 
          mozallowfullscreen="true" 
          webkitallowfullscreen="true" 
          allow="autoplay; fullscreen; xr-spatial-tracking" 
          xr-spatial-tracking 
          execution-while-out-of-viewport 
          execution-while-not-rendered 
          web-share 
          style="position: absolute; top:0; left:0; width:100%; height:100%; border: none;">
        </iframe>
      </div>
      <div class="p-4">
        <h3 class="text-xl font-semibold text-gray-900 mb-1">${prop.title}</h3>
        <p class="text-gray-600 text-sm">${prop.location}</p>
        <p class="text-gray-500 text-xs mt-2">Haz clic y arrastra para explorar 360°</p>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <section id="tour-virtual" class="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <div class="inline-flex items-center gap-2 bg-[#F0C704]/20 rounded-full px-4 py-2 mb-4">
            <i data-lucide="maximize-2" class="w-4 h-4"></i>
            <span class="text-sm font-semibold">Recorridos Virtuales Interactivos</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-bold mb-4">Explora Nuestras Propiedades en 3D</h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">Sumérgete en cada espacio con modelos 3D realistas. Gira, acerca y descubre cada detalle.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          ${embedGrid}
        </div>
        <div class="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg text-center max-w-3xl mx-auto">
          <p class="text-sm text-green-800"><strong>💡 Consejo:</strong> Arrastra el modelo con el mouse, usa los controles de zoom para ver acabados. Los recorridos 3D aumentan un 40% las visitas físicas.</p>
        </div>
      </div>
    </section>
  `;
}