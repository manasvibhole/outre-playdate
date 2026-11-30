const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(item => observer.observe(item));
} else {
  document.querySelectorAll('.reveal').forEach(item => item.classList.add('visible'));
}

// Each flashcard flips independently and exposes its state accessibly.
document.querySelectorAll('.flip-card').forEach(card => {
  card.addEventListener('click', () => {
    const flipped = card.classList.toggle('is-flipped');
    card.setAttribute('aria-pressed', String(flipped));
  });
});

// Validate the enquiry and open a pre-filled email for the visitor to send.
const enquiryForm = document.querySelector('#enquiryForm');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!enquiryForm.reportValidity()) return;
    const data = new FormData(enquiryForm);
    const subject = encodeURIComponent('Workshop Enquiry | OUTRÉ PLAYDATE');
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')}\nWorkshop preference: ${data.get('workshop')}\nPreferred date: ${data.get('date') || 'Not specified'}\n\nAbout the idea:\n${data.get('idea') || 'Not provided'}`
    );
    const feedback = document.querySelector('#formFeedback');
    if (feedback) feedback.textContent = 'Opening your email app with your enquiry details. Please review and send the email to complete your enquiry.';
    window.location.href = `mailto:imanu2020@outlook.com?subject=${subject}&body=${body}`;
  });
}
