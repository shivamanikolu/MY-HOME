/**
 * My Home - Security scripts
 * Client-Side validation and sanitization
 */

// Generate a mock CSRF token for the session if not exists
if (!sessionStorage.getItem('csrf_token')) {
  sessionStorage.setItem('csrf_token', Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15));
}
 * Client-Side validation and sanitization
 */

const SecurityForms = (() => {

  // Simple HTML tag stripping for basic client-side sanitization
  const sanitizeInput = (str) => {
    return str.replace(/[^\w. @-]/gi, function (c) {
      return '&#' + c.charCodeAt(0) + ';';
    });
  };

  // Validate form submission rate limiting
  const checkRateLimit = (formName) => {
    const key = `rate_limit_${formName}`;
    const lastSubmit = localStorage.getItem(key);
    const now = new Date().getTime();

    // 1-minute cooldown for demonstration
    if (lastSubmit && (now - parseInt(lastSubmit, 10)) < 60000) {
      return false;
    }

    localStorage.setItem(key, now.toString());
    return true;
  };

  const setupFormSecurity = () => {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
      form.addEventListener('submit', (e) => {
        
        // 1. Check Honeypot
        const honeypot = form.querySelector('input[name="hp_website_validator"]');
        if (honeypot && honeypot.value !== '') {
          e.preventDefault();
          console.warn("Honeypot filled. Bot detected.");
          return;
        }

        // 2. Client Side Rate Limiting
        const formId = form.id || 'default';
        if (!checkRateLimit(formId)) {
          e.preventDefault();
          alert("You are submitting too fast. Please wait a minute.");
          return;
        }

        // 3. Check CSRF
        let csrfInput = form.querySelector('input[name="csrf_token"]');
        if (!csrfInput) {
           console.warn("CSRF token missing in form. Injecting dynamically.");
           csrfInput = document.createElement('input');
           csrfInput.type = 'hidden';
           csrfInput.name = 'csrf_token';
           csrfInput.value = sessionStorage.getItem('csrf_token');
           form.appendChild(csrfInput);
        }

        // 4. Input Sanitization
        const inputs = form.querySelectorAll('input[type="text"], input[type="email"], textarea');
        inputs.forEach(input => {
          input.value = sanitizeInput(input.value);
        });

      });
    });
  };

  return {
    init: () => {
      document.addEventListener('DOMContentLoaded', setupFormSecurity);
    }
  }
})();

SecurityForms.init();
