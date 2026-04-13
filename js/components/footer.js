export function renderFooter(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <footer class="bg-gray-900 text-white py-12">
      <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div class="flex items-center gap-3 mb-4">
            <img src="http://inmueblesestrategicos.com/assets/images/LogoSplash-original.png" alt="Inmuebles Estratégicos" class="w-12 h-12 object-contain bg-white p-1 rounded-lg">
            <span class="font-bold text-xl">INMUEBLES <span class="text-[#F0C704]">ESTRATÉGICOS</span></span>
          </div>
          <p class="text-gray-400 text-sm">Consultores inmobiliarios especializados en bienes raíces comerciales.</p>
          <div class="flex gap-3 mt-4">
            <i data-lucide="facebook" class="w-5 h-5 text-gray-400 hover:text-[#F0C704] cursor-pointer"></i>
            <i data-lucide="twitter" class="w-5 h-5 text-gray-400 hover:text-[#F0C704] cursor-pointer"></i>
            <i data-lucide="instagram" class="w-5 h-5 text-gray-400 hover:text-[#F0C704] cursor-pointer"></i>
          </div>
        </div>
        <div><h3 class="font-semibold mb-4">Enlaces Rápidos</h3><ul class="space-y-2 text-gray-400 text-sm"><li><button onclick="window.scrollToSection('inicio')" class="hover:text-[#F0C704]">Inicio</button></li><li><button onclick="window.scrollToSection('propiedades')" class="hover:text-[#F0C704]">Propiedades</button></li><li><button onclick="window.scrollToSection('servicios')" class="hover:text-[#F0C704]">Servicios</button></li><li><button onclick="window.scrollToSection('valuacion')" class="hover:text-[#F0C704]">Valuación Gratuita</button></li></ul></div>
        <div><h3 class="font-semibold mb-4">Legal</h3><ul class="space-y-2 text-gray-400 text-sm"><li>Aviso de Privacidad</li><li>Términos y Condiciones</li><li>Certificaciones</li></ul></div>
        <div><h3 class="font-semibold mb-4">Contacto</h3><p class="text-gray-400 mb-2"><i data-lucide="phone" class="inline w-4 h-4 mr-2"></i>(477) 779 4526</p><p class="text-gray-400 mb-4"><i data-lucide="mail" class="inline w-4 h-4 mr-2"></i>contacto@inmueblesestrategicos.com</p><div class="flex gap-2"><input type="email" id="news_email" placeholder="Tu email" class="flex-1 px-3 py-2 bg-gray-800 rounded text-sm"><button id="newsletterBtn" class="bg-[#F0C704] text-gray-900 px-3 py-2 rounded text-sm font-semibold">Enviar</button></div></div>
      </div>
      <div class="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500 text-xs"><p>&copy; 2026 Inmuebles Estratégicos. Todos los derechos reservados.</p></div>
    </footer>
  `;

  const newsletterBtn = document.getElementById('newsletterBtn');
  if (newsletterBtn) {
    newsletterBtn.addEventListener('click', () => {
      const email = document.getElementById('news_email').value;
      if (email) alert(`¡Gracias por suscribirte! Enviaremos novedades a ${email}`);
      else alert('Ingresa un email válido');
    });
  }
}