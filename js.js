
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      // Toggle icon between bars and close
      menuToggle.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fa-solid fa-xmark"></i>' 
        : '<i class="fa-solid fa-bars"></i>';
    });
  }






const slides = document.querySelector('.slides');
const images = document.querySelectorAll('.slides img');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const dotsContainer = document.querySelector('.dots');

let index = 0;
const totalSlides = images.length;
let startX = 0, endX = 0;

// Create dots dynamically
if (dotsContainer && images && images.length) {
  images.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.addEventListener('click', () => showSlide(i));
    dotsContainer.appendChild(dot);
  });
}

const dots = document.querySelectorAll('.dots span');

// Show specific slide
function showSlide(i) {
  index = i;
  slides.style.transform = `translateX(-${index * 100}%)`;
  updateDots();
}

// Update active dot
function updateDots() {
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}

// Next/Prev functionality
if (next) {
  next.addEventListener('click', () => {
    index = (index + 1) % totalSlides;
    showSlide(index);
  });
}

if (prev) {
  prev.addEventListener('click', () => {
    index = (index - 1 + totalSlides) % totalSlides;
    showSlide(index);
  });
}

// Auto-slide every 5 seconds
let autoSlide = null;
if (slides) {
  autoSlide = setInterval(() => {
    index = (index + 1) % totalSlides;
    showSlide(index);
  }, 5000);
}

// Pause auto-slide on hover
const sliderEl = document.querySelector('.slider');
if (sliderEl) {
  sliderEl.addEventListener('mouseenter', () => autoSlide && clearInterval(autoSlide));
  sliderEl.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => {
      index = (index + 1) % totalSlides;
      showSlide(index);
    }, 5000);
  });
}

// Swipe support for mobile
if (slides) {
  slides.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  });

  slides.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) {
      index = (index + 1) % totalSlides; // Swipe Left
      showSlide(index);
    } else if (endX - startX > 50) {
      index = (index - 1 + totalSlides) % totalSlides; // Swipe Right
      showSlide(index);
    }
  });
}

// Initialize first slide
if (slides) {
  showSlide(index);
}

// === Assign reveal classes to sections ===
const homeSection = document.querySelector('#home .slider');
if (homeSection) {
  homeSection.classList.add('reveal-scale');
}

const categoriesSection = document.querySelector('#categories .product');
if (categoriesSection) {
  categoriesSection.classList.add('reveal');
}

document.querySelectorAll('.category-item').forEach((item, i) => {
  item.classList.add(i % 2 === 0 ? 'reveal-left' : 'reveal-right');
});

const recipesSection = document.querySelector('#recipes .recipie');
if (recipesSection) {
  recipesSection.classList.add('reveal');
}

document.querySelectorAll('.category-item-2').forEach((item, i) => {
  item.classList.add(i % 2 === 0 ? 'reveal-left' : 'reveal-right');
});

const aboutSection = document.querySelector('#about .about-section');
if (aboutSection) {
  aboutSection.classList.add('reveal');
}

const productsTitle = document.querySelector('.products-section .section-title');
if (productsTitle) {
  productsTitle.classList.add('reveal-scale');
}

document.querySelectorAll('.products-section .product-card').forEach((card, i) => {
  card.classList.add('reveal');
  card.style.animationDelay = `${(i % 4) * 90}ms`;
});

const certSection = document.querySelector('.cert-section');
if (certSection) {
  certSection.classList.add('reveal');
}

const contactSection = document.querySelector('.contact');
if (contactSection) {
  contactSection.classList.add('reveal');
}

const footerSection = document.querySelector('.main-footer');
if (footerSection) {
  footerSection.classList.add('reveal-fade');
}




// ===== Categories Slider =====
const catTrack = document.querySelector('.categories-track');
const catItems = document.querySelectorAll('.category-item');
const catPrev = document.querySelector('.cat-arrow.prev');
const catNext = document.querySelector('.cat-arrow.next');

let catIndex = 0;

// Get items per view dynamically
function getItemsPerView() {
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 4;
}

// Update slider position
function updateCatSlider() {
  if (!catTrack || !catItems || !catItems.length) return;
  const itemWidth = catItems[0].offsetWidth;
  catTrack.style.transform = `translateX(-${catIndex * itemWidth}px)`;
}

// Next slide
function nextCatSlide() {
  const itemsPerView = getItemsPerView();
  if (catIndex < catItems.length - itemsPerView) {
    catIndex++;
  } else {
    catIndex = 0; // Loop to start
  }
  updateCatSlider();
}

// Previous slide
function prevCatSlide() {
  const itemsPerView = getItemsPerView();
  if (catIndex > 0) {
    catIndex--;
  } else {
    catIndex = catItems.length - itemsPerView;
  }
  updateCatSlider();
}

// Auto slide every 3 seconds
let catAuto = null;
if (catTrack) {
  catAuto = setInterval(nextCatSlide, 3000);
}

// Pause on hover
const categoriesSliderEl = document.querySelector('.categories-slider');
if (categoriesSliderEl) {
  categoriesSliderEl.addEventListener('mouseenter', () => catAuto && clearInterval(catAuto));
  categoriesSliderEl.addEventListener('mouseleave', () => catAuto = setInterval(nextCatSlide, 3000));
}

// Button listeners
if (catNext) catNext.addEventListener('click', nextCatSlide);
if (catPrev) catPrev.addEventListener('click', prevCatSlide);

// Recalculate on resize
window.addEventListener('resize', updateCatSlider);

// Initialize
updateCatSlider();




// ===== Recipes Slider =====
const recipeTrack = document.querySelector('.categories-track-2');
const recipeItems = document.querySelectorAll('.category-item-2');
const recipePrev = document.querySelector('.categories-slider-2 .cat-arrow.prev');
const recipeNext = document.querySelector('.categories-slider-2 .cat-arrow.next');

let recipeIndex = 0;

// Get items per view
function getRecipeItemsPerView() {
  if (window.innerWidth <= 768) return 1; // Mobile
  if (window.innerWidth <= 1024) return 2; // Tablet
  return 4; // Desktop
}

// Update slider position with gap calculation
function updateRecipeSlider() {
  if (!recipeTrack || !recipeItems || !recipeItems.length) return;
  const slider = document.querySelector('.categories-slider-2');
  const sliderWidth = slider ? slider.offsetWidth : 0;
  const itemEl = recipeItems[0];
  const itemWidth = itemEl.offsetWidth; // actual visible width
  const trackStyle = window.getComputedStyle(recipeTrack);
  const gapValue = parseInt(trackStyle.gap || trackStyle.columnGap || '0') || 0;
  const paddingLeft = parseInt(trackStyle.paddingLeft || '0') || 0;

  // total width shift per index (item + gap)
  const perIndexShift = itemWidth + gapValue;

  // center offset so active item lands in the middle of slider
  const centerOffset = Math.max(0, (sliderWidth - itemWidth) / 2);
  const translateX = (recipeIndex * perIndexShift) - centerOffset + paddingLeft;

  recipeTrack.style.transform = `translateX(-${Math.round(translateX)}px)`;
}

// Next slide
function nextRecipeSlide() {
  const itemsPerView = getRecipeItemsPerView();
  if (recipeIndex < recipeItems.length - itemsPerView) {
    recipeIndex++;
  } else {
    recipeIndex = 0;
  }
  updateRecipeSlider();
}

// Previous slide
function prevRecipeSlide() {
  const itemsPerView = getRecipeItemsPerView();
  if (recipeIndex > 0) {
    recipeIndex--;
  } else {
    recipeIndex = recipeItems.length - itemsPerView;
  }
  updateRecipeSlider();
}

// Auto-slide
let recipeAutoSlide = null;
if (recipeTrack) {
  recipeAutoSlide = setInterval(nextRecipeSlide, 3000);
}

// Pause auto-slide on hover
const recipeSlider = document.querySelector('.categories-slider-2');
if (recipeSlider) {
  recipeSlider.addEventListener('mouseenter', () => recipeAutoSlide && clearInterval(recipeAutoSlide));
  recipeSlider.addEventListener('mouseleave', () => {
    recipeAutoSlide = setInterval(nextRecipeSlide, 3000);
  });
}

// Button listeners
if (recipeNext) recipeNext.addEventListener('click', nextRecipeSlide);
if (recipePrev) recipePrev.addEventListener('click', prevRecipeSlide);

// Recalculate on resize
window.addEventListener('resize', updateRecipeSlider);

// Initialize
updateRecipeSlider();



// === Recipe Filtering ===
const recipeIcons = document.querySelectorAll(".recipe-icon");
const recipeItemsAll = document.querySelectorAll(".category-item-2");

recipeIcons.forEach(icon => {
  icon.addEventListener("click", () => {
    const filter = icon.getAttribute("data-filter");

    // active icon highlight
    recipeIcons.forEach(i => i.classList.remove("active"));
    icon.classList.add("active");

    // filter items
    recipeItemsAll.forEach(item => {
      if (filter === "all" || item.getAttribute("data-category") === filter) {
        item.style.display = "block"; // show
      } else {
        item.style.display = "none"; // hide
      }
    });
  });
});
















// Wait until DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  
  // Modal Elements
  const cartModal = document.getElementById("cartModal");
  const closeBtn = document.querySelector(".close-btn");
  // (Add to Cart click handling moved to a single delegated handler below)

  // === Ensure icons appear inside the mobile toggle menu ===
  const navList = document.querySelector('#nav-links ul');
  const iconsBlock = document.querySelector('.icons');
  const originalParent = iconsBlock ? iconsBlock.parentNode : null;
  const originalNextSibling = iconsBlock ? iconsBlock.nextSibling : null;

  function placeIconsForViewport() {
    if (!navList || !iconsBlock) return;
    if (window.innerWidth <= 768) {
      if (iconsBlock.parentNode !== navList) {
        navList.appendChild(iconsBlock);
      }
    } else {
      if (originalParent && iconsBlock.parentNode !== originalParent) {
        originalParent.insertBefore(iconsBlock, originalNextSibling);
      }
    }
  }

  placeIconsForViewport();
  window.addEventListener('resize', placeIconsForViewport);

  // Close modal on X button
  closeBtn.addEventListener("click", () => {
    cartModal.style.display = "none";
  });

  // Close modal on outside click
  window.addEventListener("click", (e) => {
    if (e.target === cartModal) {
      cartModal.style.display = "none";
    }
  });

  // === IntersectionObserver reveal animations ===
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal, .reveal-fade, .reveal-scale, .reveal-left, .reveal-right')
    .forEach(el => observer.observe(el));

});


// === Load existing cart or empty ===
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Add to cart
function addToCart(product) {
  let existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  updateCartCount();
}

// (Old per-button listeners removed; replaced with delegated listener below)


// ====== CART SYSTEM ======




// === Update Cart Count in Navbar ===
function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  let totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalQty;
}

// === Single delegated Add to Cart handler (robust to bad/missing data-attrs) ===
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();

  document.body.addEventListener("click", (evt) => {
    const button = evt.target.closest(".add-to-cart");
    if (!button) return;

    const card = button.closest(".product-card");
    // Prefer DOM values from the card; fall back to data-attributes
    const name = ((card && card.querySelector(".product-name")?.textContent) || button.getAttribute("data-name") || "Product").trim();
    const priceText = (card && card.querySelector(".product-price")?.textContent) || button.getAttribute("data-price") || "0";
    const price = parseInt(String(priceText).toString().replace(/[^0-9]/g, "")) || 0;
    const image = ((card && card.querySelector(".product-img")?.getAttribute("src")) || button.getAttribute("data-image") || "images/placeholder.jpg").trim();

    // Build a collision-resistant numeric id from name+image (ignore unreliable data-id)
    const key = `${name}|${image}`;
    let hash = 5381;
    for (let i = 0; i < key.length; i++) {
      hash = ((hash << 5) + hash) + key.charCodeAt(i); // hash * 33 + char
      hash = hash | 0; // force 32-bit
    }
    const id = Math.abs(hash);

    addToCart({ id, name, price, image });

    // Silent add only
  });
});
// === Page load par count update karna na bhulo ===
document.addEventListener("DOMContentLoaded", updateCartCount);
