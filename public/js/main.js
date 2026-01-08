/**
 * Immeasurable Spaces - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('.site-nav');
  
  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      siteNav.classList.toggle('active');
    });
    
    // Close menu when clicking a link
    siteNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        siteNav.classList.remove('active');
      });
    });
  }
  
  // Lightbox for gallery
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox?.querySelector('.lightbox__image');
  const lightboxClose = lightbox?.querySelector('.lightbox__close');
  
  if (lightbox && lightboxImg) {
    // Open lightbox
    document.querySelectorAll('.gallery__item').forEach(item => {
      item.addEventListener('click', () => {
        const src = item.dataset.src;
        const caption = item.dataset.caption;
        lightboxImg.src = src;
        lightboxImg.alt = caption;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });
    
    // Close lightbox
    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    };
    
    lightboxClose?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }
  
  // Header scroll effect
  const header = document.querySelector('.site-header');
  let lastScroll = 0;
  
  if (header) {
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 100) {
        header.style.background = 'rgba(0, 0, 0, 0.98)';
      } else {
        header.style.background = 'rgba(0, 0, 0, 0.9)';
      }
      
      lastScroll = currentScroll;
    });
  }
  
  // Animate elements on scroll
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.card, .section__header');
    
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight - 100;
      
      if (isVisible && !el.classList.contains('animated')) {
        el.classList.add('animate-fade-in-up', 'animated');
      }
    });
  };
  
  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // Initial check
});
