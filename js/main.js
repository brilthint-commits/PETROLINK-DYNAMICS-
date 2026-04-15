// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      const navHeight = document.querySelector('nav').offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // Update URL hash without jumping
      history.pushState(null, null, href);
    }
  });
});

// Active Navigation Link Highlighting on Scroll
window.addEventListener('scroll', function () {
  const sections = document.querySelectorAll('header[id], section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  const navHeight = document.querySelector('nav').offsetHeight;

  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - navHeight - 10;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionBottom) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentSection) {
      link.classList.add('active');
    }
  });
});

// WhatsApp Button Configuration
document.addEventListener('DOMContentLoaded', function() {
  const whatsappBtn = document.getElementById('whatsapp-btn');
  if (whatsappBtn) {
    // Replace with your actual WhatsApp number (include country code)
    // Example: +1234567890 or 1234567890
    const phoneNumber = '1234567890';
    const message = encodeURIComponent('Hi PetroLink Dynamics, I\'d like to schedule a 15-minute station audit. Can we discuss pricing and implementation?');
    whatsappBtn.href = `https://wa.me/${phoneNumber}?text=${message}`;

    // Ensure the button opens in a new tab
    whatsappBtn.setAttribute('target', '_blank');
    whatsappBtn.setAttribute('rel', 'noopener noreferrer');
  } else {
    console.warn('WhatsApp button element with ID "whatsapp-btn" not found in DOM');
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
