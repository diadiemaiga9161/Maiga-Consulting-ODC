// Modal management
const contactBtn = document.getElementById('contact-btn');
const quoteBtn = document.getElementById('quote-btn');
const contactModal = document.getElementById('contact-modal');
const quoteModal = document.getElementById('quote-modal');
const closeContact = document.getElementById('close-contact');
const closeQuote = document.getElementById('close-quote');
const calculateBtn = document.getElementById('calculate-btn');
const priceDisplay = document.getElementById('price-display');
const detailsDisplay = document.getElementById('details-display');

contactBtn.onclick = () => contactModal.style.display = 'block';
quoteBtn.onclick = () => quoteModal.style.display = 'block';
closeContact.onclick = () => contactModal.style.display = 'none';
closeQuote.onclick = () => quoteModal.style.display = 'none';
window.onclick = (event) => {
  if (event.target == contactModal) contactModal.style.display = 'none';
  if (event.target == quoteModal) quoteModal.style.display = 'none';
};

// Quote calculation 
const prices = {
  showcase: 150000,
  corporate: 300000,
  governmental: 500000,
  woocommerce: 400000,
  mobile: 700000
};

calculateBtn.onclick = () => {
  const type = document.getElementById('type').value;
  const details = document.getElementById('details').value;

  priceDisplay.textContent = `Estimated Price: ${prices[type]} FCFA`;
  detailsDisplay.textContent = details ? `Details: ${details}` : '';
};


// Slider functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));
  slides[index].classList.add('active');
  dots[index].classList.add('active');
  currentSlide = index;
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => showSlide(index));
});

// Auto-slide every 5 seconds
setInterval(nextSlide, 5000);

// Initialize
showSlide(0);

// Rest of the existing code...
// Scroll to top button
const scrollBtn = document.createElement('button');
scrollBtn.innerHTML = '↑';
scrollBtn.id = 'scrollTopBtn';
document.body.appendChild(scrollBtn);

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollBtn.style.display = 'block';
  } else {
    scrollBtn.style.display = 'none';
  }
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});