import { scrollToSection, closeMobileMenu } from '../utils.js';

export function renderHeader(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <header class="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <div class="flex items-center gap-3 cursor-pointer" data-scroll="inicio">
            <div class="flex items-center justify-center w-12 h-12 bg-[#F0C704] rounded-lg">
              <i data-lucide="building2" class="w-7 h-7 text-gray-900"></i>
            </div>
            <div>
              <span class="text-xl font-bold text-gray-900">INMO<span class="text-[#F0C704]">PRIME</span></span>
              <p class="text-xs text-gray-600">Tu hogar ideal te espera</p>
            </div>
          </div>
          <nav class="hidden md:flex items-center gap-2">
            <button data-scroll="inicio" class="px-3 py-2 text-gray-700 hover:text-[#F0C704] font-medium">Inicio</button>
            <button data-scroll="propiedades" class="px-3 py-2 text-gray-700 hover:text-[#F0C704] font-medium">Propiedades</button>
            <button data-scroll="servicios" class="px-3 py-2 text-gray-700 hover:text-[#F0C704] font-medium">Servicios</button>
            <button data-scroll="tour-virtual" class="px-3 py-2 text-gray-700 hover:text-[#F0C704] font-medium">Tour 3D</button>
            <button data-scroll="valuacion" class="px-3 py-2 text-gray-700 hover:text-[#F0C704] font-medium">Valuación</button>
            <button data-scroll="contacto" class="px-3 py-2 text-gray-700 hover:text-[#F0C704] font-medium">Contacto</button>
          </nav>
          <div class="hidden md:flex items-center gap-3">
            <button class="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-[#F0C704] transition">
              <i data-lucide="phone" class="w-4 h-4"></i>
              <span>+52 55 1234 5678</span>
            </button>
          </div>
          <button id="mobile-menu-btn" class="md:hidden p-2 hover:bg-gray-100 rounded-lg">
            <i data-lucide="menu" class="w-6 h-6"></i>
          </button>
        </div>
        <div id="mobile-menu" class="md:hidden hidden py-4 border-t flex flex-col gap-2">
          <button data-scroll="inicio" class="text-left px-3 py-2 hover:bg-gray-100 rounded">Inicio</button>
          <button data-scroll="propiedades" class="text-left px-3 py-2 hover:bg-gray-100 rounded">Propiedades</button>
          <button data-scroll="servicios" class="text-left px-3 py-2 hover:bg-gray-100 rounded">Servicios</button>
          <button data-scroll="tour-virtual" class="text-left px-3 py-2 hover:bg-gray-100 rounded">Tour 3D</button>
          <button data-scroll="valuacion" class="text-left px-3 py-2 hover:bg-gray-100 rounded">Valuación</button>
          <button data-scroll="contacto" class="text-left px-3 py-2 hover:bg-gray-100 rounded">Contacto</button>
          <hr class="my-2">
          <button class="bg-[#F0C704] text-gray-900 py-2 rounded-lg font-semibold flex items-center justify-center gap-2">
            <i data-lucide="phone" class="w-4 h-4"></i> Llamar ahora
          </button>
        </div>
      </div>
    </header>
  `;

  const scrollButtons = container.querySelectorAll('[data-scroll]');
  scrollButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      scrollToSection(btn.getAttribute('data-scroll'));
      closeMobileMenu();
    });
  });

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  }
}