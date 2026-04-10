export function renderValuationForm(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <section id="valuacion" class="py-20 bg-gradient-to-br from-[#F0C704]/10 to-[#F0C704]/5">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12"><div class="inline-flex bg-[#F0C704] p-4 rounded-full mb-4"><i data-lucide="calculator" class="w-8 h-8 text-gray-900"></i></div><h2 class="text-3xl font-bold">Valúa tu Propiedad Gratis</h2><p class="text-lg text-gray-600 mt-4">Obtén una valuación profesional sin compromiso. Respuesta en 24 horas.</p></div>
        <div class="bg-white rounded-2xl shadow-xl p-8">
          <form id="valuationForm">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6"><div><label class="block text-sm font-medium mb-2"><i data-lucide="user" class="inline w-4 h-4 mr-1"></i> Nombre *</label><input type="text" id="val_nombre" required class="w-full border border-gray-300 rounded-lg p-3"></div><div><label class="block text-sm font-medium mb-2"><i data-lucide="mail" class="inline w-4 h-4 mr-1"></i> Email *</label><input type="email" id="val_email" required class="w-full border border-gray-300 rounded-lg p-3"></div><div><label class="block text-sm font-medium mb-2"><i data-lucide="phone" class="inline w-4 h-4 mr-1"></i> Teléfono *</label><input type="tel" id="val_telefono" required class="w-full border border-gray-300 rounded-lg p-3"></div><div><label class="block text-sm font-medium mb-2"><i data-lucide="home" class="inline w-4 h-4 mr-1"></i> Tipo Propiedad *</label><select id="val_tipo" required class="w-full border border-gray-300 rounded-lg p-3"><option value="">Selecciona...</option><option>Casa</option><option>Departamento</option><option>Terreno</option><option>Local Comercial</option></select></div><div class="md:col-span-2"><label class="block text-sm font-medium mb-2"><i data-lucide="map-pin" class="inline w-4 h-4 mr-1"></i> Dirección *</label><input type="text" id="val_direccion" required class="w-full border border-gray-300 rounded-lg p-3"></div><div><label>Metros cuadrados</label><input type="number" id="val_m2" class="w-full border border-gray-300 rounded-lg p-3"></div><div><label>Recámaras</label><input type="number" id="val_recamaras" class="w-full border border-gray-300 rounded-lg p-3"></div></div>
            <button type="submit" class="w-full bg-[#F0C704] hover:bg-[#D4B003] py-3 rounded-lg font-bold text-gray-900 flex items-center justify-center gap-2"><i data-lucide="calculator"></i> Solicitar Valuación Gratuita</button>
            <p class="text-center text-gray-500 text-sm mt-4">* Campos requeridos. Asesor se comunicará en menos de 24h.</p>
          </form>
        </div>
        <div class="grid grid-cols-3 gap-6 mt-12 text-center"><div><div class="text-3xl font-bold text-[#F0C704]">24h</div><p>Respuesta rápida</p></div><div><div class="text-3xl font-bold text-[#F0C704]">100%</div><p>Sin compromiso</p></div><div><div class="text-3xl font-bold text-[#F0C704]">+15 años</div><p>Experiencia</p></div></div>
      </div>
    </section>
  `;

  const form = document.getElementById('valuationForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('¡Gracias! Un asesor se comunicará contigo pronto para realizar la valuación de tu propiedad.');
    form.reset();
  });
}