export function renderContactSection(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <section id="contacto" class="py-20 bg-gradient-to-br from-[#F0C704] to-[#D4B003]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div class="text-gray-900"><h2 class="text-3xl font-bold mb-6">Contáctanos Hoy</h2><p class="text-lg mb-8">Nuestro equipo de expertos está listo para ayudarte a encontrar la propiedad perfecta.</p>
          <div class="space-y-4"><div class="flex gap-4 bg-white/30 p-4 rounded-lg"><i data-lucide="phone" class="w-6 h-6"></i><div><h3 class="font-semibold">Teléfono</h3><p>(477) 779 4526</p></div></div><div class="flex gap-4 bg-white/30 p-4 rounded-lg"><i data-lucide="mail" class="w-6 h-6"></i><div><h3 class="font-semibold">Email</h3><p>contacto@inmueblesestrategicos.com</p></div></div><div class="flex gap-4 bg-white/30 p-4 rounded-lg"><i data-lucide="map-pin" class="w-6 h-6"></i><div><h3 class="font-semibold">Oficina Principal</h3><p>Av. Reforma 123, León, Gto.</p></div></div></div>
        </div>
        <div class="bg-white rounded-2xl p-8 shadow-xl"><h3 class="text-2xl font-bold mb-2">Envíanos un mensaje</h3><form id="contactForm"><div class="grid grid-cols-2 gap-4 mb-4"><input type="text" placeholder="Nombre *" id="contact_nombre" class="border p-3 rounded-lg" required><input type="text" placeholder="Apellido *" id="contact_apellido" class="border p-3 rounded-lg" required></div><input type="email" placeholder="Email *" id="contact_email" class="w-full border p-3 rounded-lg mb-4" required><input type="tel" placeholder="Teléfono *" id="contact_telefono" class="w-full border p-3 rounded-lg mb-4" required><select id="contact_interes" class="w-full border p-3 rounded-lg mb-4"><option>Estoy interesado en *</option><option>Comprar</option><option>Vender</option><option>Rentar</option><option>Valuación</option></select><textarea rows="3" placeholder="Mensaje" id="contact_mensaje" class="w-full border p-3 rounded-lg mb-4"></textarea><button type="submit" class="w-full bg-[#F0C704] hover:bg-[#D4B003] py-3 rounded-lg font-semibold flex items-center justify-center gap-2"><i data-lucide="send"></i> Enviar mensaje</button></form></div>
      </div>
    </section>
  `;

  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Mensaje enviado. Te contactaremos a la brevedad.');
    form.reset();
  });
}