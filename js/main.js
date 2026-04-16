/**
 * My Home - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {

  // Navbar Scroll Effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Intersection Observer for scroll animations (fade-up, fade-in)
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.fade-up, .fade-in');
  animatedElements.forEach(el => observer.observe(el));

  // Exit Intent Popup
  let exitIntentShown = sessionStorage.getItem('exitIntentShown');
  
  if (!exitIntentShown) {
    document.addEventListener('mouseout', (e) => {
      if (e.clientY < 50) {
        // Mock showing popup
        console.log("Exit intent triggered - show popup");
        sessionStorage.setItem('exitIntentShown', 'true');
        // showExitPopupWidget();
      }
    });
  }

  // Hamburger Menu
  const hamburger = document.querySelector('.hamburger-menu');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      // Toggle mobile menu
      console.log('Toggle mobile menu overlay');
    });
  }

  // EMI Calculator Logic
  const loanAmountInput = document.getElementById('loanAmount');
  const interestRateInput = document.getElementById('interestRate');
  const loanTenureSlider = document.getElementById('loanTenureSlider');
  const loanTenureVal = document.getElementById('loanTenureVal');
  const emiResult = document.getElementById('emiResult');

  function calculateEMI() {
    if(!loanAmountInput || !interestRateInput || !loanTenureSlider || !emiResult) return;
    
    let principal = parseFloat(loanAmountInput.value);
    let rate = parseFloat(interestRateInput.value) / 12 / 100;
    let time = parseFloat(loanTenureSlider.value) * 12; // in months
    
    if (isNaN(principal) || isNaN(rate) || isNaN(time)) return;
    
    let emi = (principal * rate * Math.pow(1 + rate, time)) / (Math.pow(1 + rate, time) - 1);
    
    loanTenureVal.textContent = loanTenureSlider.value;
    emiResult.textContent = '₹ ' + Math.round(emi).toLocaleString('en-IN');
  }

  if(loanAmountInput) {
    loanAmountInput.addEventListener('input', calculateEMI);
    interestRateInput.addEventListener('input', calculateEMI);
    loanTenureSlider.addEventListener('input', calculateEMI);
    calculateEMI(); // initial calc
  }

  // Phone Masking Logic
  const maskedPhones = document.querySelectorAll('.masked-phone');
  maskedPhones.forEach(phoneEl => {
    phoneEl.addEventListener('click', () => {
      const actualPhone = phoneEl.getAttribute('data-phone');
      if (actualPhone) {
        phoneEl.textContent = actualPhone;
        phoneEl.style.textDecoration = 'none';
        phoneEl.style.cursor = 'default';
        
        // Wrap in link so it's clickable to call
        const wrapper = document.createElement('a');
        wrapper.href = 'tel:' + actualPhone.replace(/\s/g, '');
        wrapper.style.color = 'var(--hyd-gold)';
        wrapper.textContent = actualPhone;
        
        phoneEl.innerHTML = '';
        phoneEl.appendChild(wrapper);
      }
    });
  });

  // Cookie Consent Banner
  if (!localStorage.getItem('cookieConsent')) {
    const banner = document.createElement('div');
    banner.style.cssText = 'position:fixed; bottom:0; left:0; width:100%; background:#1A1A2E; color:#fff; padding:16px 24px; z-index:1000; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; box-shadow:0 -4px 20px rgba(0,0,0,0.2);';
    banner.innerHTML = `
      <div style="font-size:13px; max-width:800px; margin-bottom:12px;">We use cookies to improve your experience and track analytics to provide you with better curated luxury properties. By browsing this website, you agree to our use of cookies.</div>
      <div style="display:flex; gap:12px;">
        <button id="acceptCookies" style="background:#C9A84C; color:#fff; border:none; padding:10px 24px; border-radius:8px; cursor:pointer; font-weight:600; height:fit-content;">Accept</button>
      </div>
    `;
    document.body.appendChild(banner);
    
    document.getElementById('acceptCookies').addEventListener('click', () => {
      localStorage.setItem('cookieConsent', 'true');
      banner.style.display = 'none';
    });
  }

  // Whatsapp Form Routing for Generic Contact Form
  const contactForm = document.getElementById('contactForm');
  const routeForm = (e, formNode) => {
    e.preventDefault();
    const inputs = formNode.querySelectorAll('input, textarea');
    let msg = 'Hello My Home! I am reaching out from your website.%0A';
    inputs.forEach(i => {
      if(i.value && i.name !== 'hp_website_validator' && i.name !== 'csrf_token') {
        msg += `%0A*${i.placeholder || 'Field'}*: ${i.value}`;
      }
    });
    window.open(`https://wa.me/919393220207?text=${msg}`, '_blank');
  };

  if(contactForm) contactForm.addEventListener('submit', (e) => routeForm(e, contactForm));

  const enquiryForm = document.getElementById('enquiryForm');
  if(enquiryForm) enquiryForm.addEventListener('submit', (e) => routeForm(e, enquiryForm));

});

// Global Wishlist Toggle (Called directly from inline HTML onClick)
window.toggleWishlist = function(element) {
  element.classList.toggle('active');
  const icon = element.querySelector('i');
  if (element.classList.contains('active')) {
    icon.classList.remove('fa-regular');
    icon.classList.add('fa-solid');
  } else {
    icon.classList.remove('fa-solid');
    icon.classList.add('fa-regular');
  }
};
