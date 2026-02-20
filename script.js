// ── Scroll Reveal ──
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => revealObserver.observe(el));


// ── Sticky Nav Shadow ──
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  nav.style.boxShadow = window.scrollY > 40
    ? '0 4px 24px rgba(26,74,122,0.16)'
    : '0 2px 20px rgba(26,74,122,0.10)';
});


// ── Validation Helper ──
function validate(id, condition, errId) {
  const el = document.getElementById(id);
  const err = document.getElementById(errId);
  if (!condition(el.value)) {
    el.classList.add('error');
    err.classList.add('show');
    return false;
  }
  el.classList.remove('error');
  err.classList.remove('show');
  return true;
}


// ── Form Submission ──
function submitForm() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let valid = true;

  valid = validate('fname',   v => v.trim().length > 0,       'fname-err')   && valid;
  valid = validate('lname',   v => v.trim().length > 0,       'lname-err')   && valid;
  valid = validate('email',   v => emailRegex.test(v.trim()), 'email-err')   && valid;
  valid = validate('subject', v => v !== '',                  'subject-err') && valid;
  valid = validate('message', v => v.trim().length >= 20,     'message-err') && valid;

  if (!valid) return;

  const data = {
    firstName : document.getElementById('fname').value.trim(),
    lastName  : document.getElementById('lname').value.trim(),
    email     : document.getElementById('email').value.trim(),
    subject   : document.getElementById('subject').value,
    message   : document.getElementById('message').value.trim()
  };

  fetch('https://formspree.io/f/xbdaazka', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  .then(response => {
    if (response.ok) {
      document.getElementById('formWrapper').style.display = 'none';
      document.getElementById('formSuccess').classList.add('show');
    } else {
      alert('Something went wrong. Please try again.');
    }
  })
  .catch(() => {
    alert('Network error. Please check your connection.');
  });
}


// ── Clear errors on typing ──
['fname', 'lname', 'email', 'subject', 'message'].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', function () {
    this.classList.remove('error');
    const err = document.getElementById(id + '-err');
    if (err) err.classList.remove('show');
  });
});