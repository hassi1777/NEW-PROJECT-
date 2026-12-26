const header = document.getElementById('topbar');
const topBtn = document.getElementById('topBtn');
addEventListener('scroll', () => {
  if (header) header.classList.toggle('scrolled', scrollY > 12);
  if (topBtn) topBtn.classList.toggle('show', scrollY > 650);
}, { passive: true });
if (topBtn) topBtn.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
if (burger && mobileMenu) {
  burger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    burger.textContent = open ? '✕' : '☰';
    burger.setAttribute('aria-expanded', open);
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burger.textContent = '☰';
    burger.setAttribute('aria-expanded', 'false');
  }));
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal:not(.in)').forEach(el => revealObserver.observe(el));

const dateInput = document.getElementById('date');
if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

const form = document.getElementById('bookingForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const fname = v('fname'), lname = v('lname'), phone = v('phone'),
          service = v('service'), date = v('date'), time = v('time'), note = v('note');
    if (!fname || !lname || !phone || !service || !date || !time) {
      const first = ['fname','lname','phone','service','date','time'].find(id => !v(id));
      if (first) document.getElementById(first).focus();
      return;
    }
    const formatted = new Date(date + 'T00:00:00').toLocaleDateString('en-PK', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
    const message = `Hello, I would like to book an appointment at Bright Smile Dental.\n\n*Name:* ${fname} ${lname}\n*Contact:* ${phone}\n*Service:* ${service}\n*Date:* ${formatted}\n*Time:* ${time}\n${note ? `*Notes:* ${note}\n` : ''}\nPlease confirm my slot. Thank you!`;
    const toast = document.getElementById('toast');
    if (toast) {
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3500);
    }
    setTimeout(() => window.open(`https://wa.me/923000000000?text=${encodeURIComponent(message)}`, '_blank'), 400);
  });
}

// Scroll progress bar
const progress = document.getElementById('scrollProgress');
if (progress) {
  addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
  }, { passive: true });
}

// Treatment finder
const finderBtns = document.querySelectorAll('.finder-btn');
const finderTitle = document.getElementById('finderTitle');
const finderText = document.getElementById('finderText');
finderBtns.forEach(btn => btn.addEventListener('click', () => {
  finderBtns.forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  if (finderTitle) finderTitle.textContent = btn.dataset.title;
  if (finderText) finderText.textContent = btn.dataset.text;
}));
