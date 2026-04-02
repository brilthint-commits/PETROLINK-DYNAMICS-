// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// WhatsApp Button Configuration
document.addEventListener('DOMContentLoaded', function() {
  const whatsappBtn = document.getElementById('whatsapp-btn');
  if (whatsappBtn) {
    // Replace with your actual WhatsApp number (include country code)
    const phoneNumber = '1234567890';
    const message = encodeURIComponent('Hi PetroLink Dynamics, I\'d like to schedule a 15-minute station audit. Can we discuss pricing and implementation?');
    whatsappBtn.href = `https://wa.me/${phoneNumber}?text=${message}`;
  }
});

// Navbar Background on Scroll
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('nav');
  if (window.scrollY > 50) {
    navbar.classList.add('shadow-lg');
  } else {
    navbar.classList.remove('shadow-lg');
  }
});

// Add fade-in animation on page load
window.addEventListener('load', function() {
  document.querySelectorAll('section').forEach((section, index) => {
    setTimeout(() => {
      section.classList.add('fade-in-up');
    }, index * 100);
  });
});