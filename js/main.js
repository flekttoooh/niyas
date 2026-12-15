/* ==========================================================================
   MUHAMMED NIYAS — CINEMATIC VIDEO EDITOR PORTFOLIO INTERACTIVITY
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initFooterYear();
  initScrollReveal();
  initProjectFilters();
  initProjectModal();
  initCopyButtons();
  initContactForm();
  initMobileNavAutoClose();
});

function initFooterYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal-up');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function initProjectFilters() {
  const buttons = document.querySelectorAll('.project-filters .filter-btn');
  const cards = document.querySelectorAll('.project-col');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });
}

function initProjectModal() {
  const modalEl = document.getElementById('projectModal');
  if (!modalEl) return;

  modalEl.addEventListener('show.bs.modal', (event) => {
    const trigger = event.relatedTarget;
    if (!trigger) return;

    const title = trigger.dataset.title || '';
    const category = trigger.dataset.category || '';
    const image = trigger.dataset.image || '';
    const summary = trigger.dataset.summary || '';
    const points = (trigger.dataset.points || '').split('|').filter(Boolean);

    document.getElementById('projectModalTitle').textContent = title;
    document.getElementById('projectModalCategory').textContent = category;
    const imgEl = document.getElementById('projectModalImg');
    imgEl.src = image;
    imgEl.alt = title;
    document.getElementById('projectModalSummary').textContent = summary;

    const listEl = document.getElementById('projectModalPoints');
    listEl.innerHTML = '';
    points.forEach((pt) => {
      const li = document.createElement('li');
      li.innerHTML = `<i class="bi bi-check2 text-gold"></i> <span></span>`;
      li.querySelector('span').textContent = pt;
      listEl.appendChild(li);
    });
  });
}

function initCopyButtons() {
  const buttons = document.querySelectorAll('.btn-copy-mini');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        const icon = btn.querySelector('i');
        if (icon) {
          icon.className = 'bi bi-check2';
          setTimeout(() => {
            icon.className = 'bi bi-copy';
          }, 1600);
        }
      } catch {
        // Clipboard permission restricted
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById('portfolioContactForm');
  const statusEl = document.getElementById('formStatusMsg');
  if (!form || !statusEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('firstName').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const service = document.getElementById('serviceSelect').value;
    const message = document.getElementById('messageInput').value.trim();

    if (!name || !email || !message) {
      statusEl.textContent = 'Please fill in your name, email, and project brief.';
      return;
    }

    const subject = encodeURIComponent(`Video Editing Inquiry (${service}) — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nProject Type: ${service}\n\nBrief:\n${message}`
    );

    statusEl.textContent = `Thanks, ${name}! Opening your email draft to niyaschachu11@gmail.com...`;
    window.location.href = `mailto:niyaschachu11@gmail.com?subject=${subject}&body=${body}`;
    form.reset();
  });
}

function initMobileNavAutoClose() {
  const navCollapse = document.getElementById('navbarNav');
  if (!navCollapse || typeof bootstrap === 'undefined') return;

  const links = navCollapse.querySelectorAll('a.nav-link, a.btn');
  links.forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
        bsCollapse.hide();
      }
    });
  });
}
