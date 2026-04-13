export function renderServices(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <section id="servicios" class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="inline-flex items-center gap-2 bg-[#F0C704]/20 text-gray-900 px-4 py-2 rounded-full mb-4">
          <i data-lucide="award" class="w-4 h-4"></i>
          <span class="text-sm font-semibold">Servicios Profesionales</span>
        </div>
        <h2 class="text-3xl sm:text-4xl font-bold mb-4">Soluciones Inmobiliarias Integrales</h2>
        <p class="text-lg text-gray-600 max-w-3xl mx-auto mb-16">Ofrecemos un servicio 360° para todas tus necesidades inmobiliarias, desde la búsqueda hasta el cierre de la operación.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="p-6 border-2 border-gray-100 rounded-xl hover:border-[#F0C704] hover:shadow-xl transition-all group"><div class="w-14 h-14 bg-[#F0C704]/20 group-hover:bg-[#F0C704] rounded-xl flex items-center justify-center mb-4"><i data-lucide="home" class="w-7 h-7 text-[#F0C704] group-hover:text-gray-900"></i></div><h3 class="text-lg font-semibold mb-2">Compra de Propiedades</h3><p class="text-gray-600 text-sm">Te ayudamos a encontrar la propiedad perfecta.</p></div>
          <div class="p-6 border-2 border-gray-100 rounded-xl hover:border-[#F0C704] hover:shadow-xl transition-all group"><div class="w-14 h-14 bg-[#F0C704]/20 group-hover:bg-[#F0C704] rounded-xl flex items-center justify-center mb-4"><i data-lucide="key" class="w-7 h-7 text-[#F0C704] group-hover:text-gray-900"></i></div><h3 class="text-lg font-semibold mb-2">Alquiler</h3><p class="text-gray-600 text-sm">Gestión completa de alquileres.</p></div>
          <div class="p-6 border-2 border-gray-100 rounded-xl hover:border-[#F0C704] hover:shadow-xl transition-all group"><div class="w-14 h-14 bg-[#F0C704]/20 group-hover:bg-[#F0C704] rounded-xl flex items-center justify-center mb-4"><i data-lucide="trending-up" class="w-7 h-7 text-[#F0C704] group-hover:text-gray-900"></i></div><h3 class="text-lg font-semibold mb-2">Vende tu Propiedad</h3><p class="text-gray-600 text-sm">Valoración gratuita y marketing digital.</p></div>
          <div class="p-6 border-2 border-gray-100 rounded-xl hover:border-[#F0C704] hover:shadow-xl transition-all group"><div class="w-14 h-14 bg-[#F0C704]/20 group-hover:bg-[#F0C704] rounded-xl flex items-center justify-center mb-4"><i data-lucide="calculator" class="w-7 h-7 text-[#F0C704] group-hover:text-gray-900"></i></div><h3 class="text-lg font-semibold mb-2">Valuación Profesional</h3><p class="text-gray-600 text-sm">Avalúos certificados.</p></div>
          <div class="p-6 border-2 border-gray-100 rounded-xl hover:border-[#F0C704] hover:shadow-xl transition-all group"><div class="w-14 h-14 bg-[#F0C704]/20 group-hover:bg-[#F0C704] rounded-xl flex items-center justify-center mb-4"><i data-lucide="shield" class="w-7 h-7 text-[#F0C704] group-hover:text-gray-900"></i></div><h3 class="text-lg font-semibold mb-2">Asesoría Legal</h3><p class="text-gray-600 text-sm">Acompañamiento legal completo.</p></div>
          <div class="p-6 border-2 border-gray-100 rounded-xl hover:border-[#F0C704] hover:shadow-xl transition-all group"><div class="w-14 h-14 bg-[#F0C704]/20 group-hover:bg-[#F0C704] rounded-xl flex items-center justify-center mb-4"><i data-lucide="file-text" class="w-7 h-7 text-[#F0C704] group-hover:text-gray-900"></i></div><h3 class="text-lg font-semibold mb-2">Gestión Documental</h3><p class="text-gray-600 text-sm">Trámites rápidos y seguros.</p></div>
          <div class="p-6 border-2 border-gray-100 rounded-xl hover:border-[#F0C704] hover:shadow-xl transition-all group"><div class="w-14 h-14 bg-[#F0C704]/20 group-hover:bg-[#F0C704] rounded-xl flex items-center justify-center mb-4"><i data-lucide="users" class="w-7 h-7 text-[#F0C704] group-hover:text-gray-900"></i></div><h3 class="text-lg font-semibold mb-2">Agentes Expertos</h3><p class="text-gray-600 text-sm">Más de 15 años de experiencia.</p></div>
          <div class="p-6 border-2 border-gray-100 rounded-xl hover:border-[#F0C704] hover:shadow-xl transition-all group"><div class="w-14 h-14 bg-[#F0C704]/20 group-hover:bg-[#F0C704] rounded-xl flex items-center justify-center mb-4"><i data-lucide="award" class="w-7 h-7 text-[#F0C704] group-hover:text-gray-900"></i></div><h3 class="text-lg font-semibold mb-2">Certificación de Calidad</h3><p class="text-gray-600 text-sm">Estándares internacionales.</p></div>
        </div>
        <div class="mt-16 bg-gradient-to-r from-[#F0C704] to-[#D4B003] rounded-2xl p-8 text-center">
          <h3 class="text-2xl font-bold mb-4 text-gray-900">¿Necesitas asesoría personalizada?</h3>
          <p class="text-lg text-gray-800 mb-6">Agenda una consulta gratuita con uno de nuestros expertos inmobiliarios</p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <button id="btnAgendarConsulta" class="px-8 py-3 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 shadow-lg">Agendar Consulta</button>
            <button id="btnVerPropiedades" class="px-8 py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 border-2 border-gray-900">Ver Propiedades</button>
          </div>
        </div>
      </div>
    </section>
  `;

  const btnAgendar = document.getElementById('btnAgendarConsulta');
  const btnVerProps = document.getElementById('btnVerPropiedades');
  if (btnAgendar) {
    btnAgendar.addEventListener('click', () => {
      window.scrollToSection('contacto');
    });
  }
  if (btnVerProps) {
    btnVerProps.addEventListener('click', () => {
      window.scrollToSection('propiedades');
    });
  }
}