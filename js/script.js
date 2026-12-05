// ===== Menu Toggle Mobile =====
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');

  const icon = menuToggle.querySelector('i');
  if (navMenu.classList.contains('active')) {
    icon.classList.replace('fa-bars', 'fa-xmark');
  } else {
    icon.classList.replace('fa-xmark', 'fa-bars');
  }
});

// Tutup menu kalau link diklik
document.querySelectorAll('#navMenu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    const icon = menuToggle.querySelector('i');
    icon.classList.replace('fa-xmark', 'fa-bars');
  });
});

// ===== Navbar berubah kalau di-scroll =====
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 5px 25px rgba(0,0,0,0.15)';
  } else {
    navbar.style.boxShadow = '0 3px 20px rgba(0,0,0,0.04)';
  }
});

// ===== Highlight menu yang aktif pas scroll =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('#navMenu a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#d4a94f';
    }
  });
});

// ===== Tombol Download CV =====
const downloadBtn = document.querySelector('.about-info .btn-primary');
if (downloadBtn) {
  downloadBtn.addEventListener('click', (e) => {
    e.preventDefault();
    alert('CV sedang disiapkan! Ganti link # dengan link CV asli kamu ya 😊');
  });
}

// ===== Animasi muncul pas scroll =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.skill-card, .research-card, .timeline-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.6s ease';
  observer.observe(el);
});

// ===== Tahun di footer otomatis =====
const footerText = document.querySelector('footer p');
if (footerText) {
  footerText.textContent = `© ${new Date().getFullYear()} Personal Portfolio. All Rights Reserved.`;
}