import { renderHeader } from './components/header.js';
import { renderHero } from './components/hero.js';
import { renderServices } from './components/services.js';
import { renderPropertyCatalog } from './components/propertyCatalog.js';
import { renderValuationForm } from './components/valuationForm.js';
import { renderContactSection } from './components/contactSection.js';
import { renderFooter } from './components/footer.js';

renderHeader('header');
renderHero('hero');
renderServices('services');
await renderPropertyCatalog('property-catalog');
renderValuationForm('valuation-form');
renderContactSection('contact-section');
renderFooter('footer');

window.scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) element.scrollIntoView({ behavior: 'smooth' });
};

// Asegurar que los iconos de Lucide se actualicen después de todo
if (window.lucide) {
  window.lucide.createIcons();
}