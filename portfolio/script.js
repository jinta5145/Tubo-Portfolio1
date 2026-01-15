// Page navigation functionality
const pages = {
  home: document.getElementById('home-page'),
  about: document.getElementById('about-page'),
  skills: document.getElementById('skills-page'),
  contact: document.getElementById('contact-page')
};

const navLinks = document.querySelectorAll('[data-page]');

function showPage(pageId) {
  // Hide all pages
  Object.values(pages).forEach(page => {
    if (page) {
      page.classList.add('hidden');
    }
  });
  
  // Show selected page
  if (pages[pageId]) {
    pages[pageId].classList.remove('hidden');
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  
  // Update active nav link
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-page') === pageId) {
      link.classList.add('active');
    }
  });
}

// Add click handlers to all navigation links
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const pageId = link.getAttribute('data-page');
    if (pageId && pages[pageId]) {
      showPage(pageId);
    }
  });
});

// Show home page by default
showPage('home');

