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

// Si hay búsqueda pendiente desde el hero, aplicarla
const searchTerm = sessionStorage.getItem('searchTerm');
if (searchTerm) {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.value = searchTerm;
    searchInput.dispatchEvent(new Event('input'));
    sessionStorage.removeItem('searchTerm');
  }
}
const filterType = sessionStorage.getItem('filterType');
if (filterType) {
  // Simular clic en filtro correspondiente
  const filterBtn = document.querySelector(`.filter-btn[data-filter="${filterType}"]`);
  if (filterBtn) filterBtn.click();
  sessionStorage.removeItem('filterType');
}

renderValuationForm('valuation-form');
renderContactSection('contact-section');
renderFooter('footer');

window.scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) element.scrollIntoView({ behavior: 'smooth' });
};