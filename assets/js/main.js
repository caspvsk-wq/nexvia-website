/* NEXVIA website script: mobile menu, footer year, contact form. */

// Mobile menu: the button with class "menu" shows or hides the links.
const menuBtn = document.querySelector('.menu');
const nav = document.getElementById('site-nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
}

// Keeps the copyright year in the footer current.
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

// Contact form. It sends to Web3Forms once a real access key is added
// in contact.html (see README.md, "Turning on the contact form").
const form = document.getElementById('contact-form');
if (form) {
  const status = document.getElementById('form-status');
  const say = msg => { status.textContent = msg; status.classList.add('show'); };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const key = form.querySelector('[name=access_key]').value;
    if (!key || key.startsWith('YOUR_')) {
      say('The online form is not connected yet. Please email caspvsk@gmail.com or call +91 81798 72132 and we will get back to you.');
      return;
    }

    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        say('Thank you. Your message has reached us and we will be in touch soon.');
      } else {
        throw new Error(data.message);
      }
    } catch {
      say('Sorry, the message could not be sent. Please email caspvsk@gmail.com or call +91 81798 72132.');
    } finally {
      btn.disabled = false;
    }
  });
}
