// =============================================
// DOBU MARTIAL ARTS — UI Enhancement Scripts
// =============================================

// ---------- Scroll Reveal Animation ----------
document.addEventListener('DOMContentLoaded', function() {
  
  // Auto-add animate-on-scroll to card columns and key sections
  const animateTargets = document.querySelectorAll(
    '.col-sm-4, .col-md-4, .col-md-6, .col, .about-content, ' +
    '.details, .card-footer, .page-header, section, ' +
    '.container-xxl > .text-center, .container > .text-center'
  );
  
  animateTargets.forEach(function(el) {
    if (!el.classList.contains('animate-on-scroll')) {
      el.classList.add('animate-on-scroll');
    }
  });

  // IntersectionObserver for scroll-triggered animations
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-on-scroll').forEach(function(el) {
    observer.observe(el);
  });

  // ---------- Navbar Scroll Effect ----------
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 50) {
        navbar.style.padding = '6px 0';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
      } else {
        navbar.style.padding = '12px 0';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
      }
      
      lastScroll = currentScroll;
    });
  }

  // ---------- Smooth Page Load ----------
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  requestAnimationFrame(function() {
    document.body.style.opacity = '1';
  });
});
