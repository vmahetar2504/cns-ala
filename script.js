// Initialize Scroll Animations
document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    duration: 800,
    once: true,
    easing: 'ease-in-out'
  });
});

// Typing Effect
const text = "CRYPTOGRAPHY AND NETWORK SECURITY ";
let i = 0;

function typing() {
  if (i < text.length) {
    const el = document.getElementById("typing");
    if (el) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 60);
    }
  }
}

// Preloader and Initializer
window.onload = () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.style.opacity = '0';
    setTimeout(() => preloader.style.display = 'none', 500);
  }
  typing();
};

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (window.scrollY > 100) {
    nav.classList.add('navbar-scrolled');
  } else {
    nav.classList.remove('navbar-scrolled');
  }
});