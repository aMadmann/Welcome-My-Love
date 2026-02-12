const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".about__container .section__header", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".about__container .section__description", {
  ...scrollRevealOption,
  delay: 500,
  interval: 500,
});
ScrollReveal().reveal(".about__container img", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".service__container .section__header", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".service__container .section__description", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".service__card", {
  duration: 1000,
  delay: 1000,
  interval: 500,
});

const swiper = new Swiper(".swiper", {
  loop: true,
  pagination: {
    el: ".swiper-pagination",
  },
});

ScrollReveal().reveal(".blog__content .section__header", {
  ...scrollRevealOption,
});
ScrollReveal().reveal(".blog__content h4", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".blog__content p", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".blog__content .blog__btn", {
  ...scrollRevealOption,
  delay: 1500,
});

const instagram = document.querySelector(".instagram__flex");

Array.from(instagram.children).forEach((item) => {
  const duplicateNode = item.cloneNode(true);
  duplicateNode.setAttribute("aria-hidden", true);
  instagram.appendChild(duplicateNode);
});

// Falling flowers animation
function createFlower() {
  const flowersContainer = document.querySelector('.flowers-container');
  const flower = document.createElement('div');
  flower.className = 'flower';
  
  // Random flower emoji
  const flowers = ['🌸', '🌺', '🌻', '🌼', '🌷', '🌹', '💐', '🏵️'];
  flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
  
  // Random position
  flower.style.left = Math.random() * 100 + 'vw';
  flower.style.animationDuration = (Math.random() * 3 + 5) + 's';
  flower.style.opacity = Math.random() * 0.5 + 0.5;
  flower.style.fontSize = (Math.random() * 20 + 20) + 'px';
  
  flowersContainer.appendChild(flower);
  
  // Remove flower after animation
  setTimeout(() => {
    flower.remove();
  }, 8000);
}

// Create flowers continuously
setInterval(createFlower, 300);

// Create initial batch
for (let i = 0; i < 15; i++) {
  setTimeout(createFlower, i * 200);
}

// Music autoplay
document.addEventListener('DOMContentLoaded', function() {
  const bgMusic = document.getElementById('bgMusic');
  const overlay = document.getElementById('music-overlay');
  
  overlay.addEventListener('click', function() {
    bgMusic.play();
    overlay.classList.add('hidden');
  });
});