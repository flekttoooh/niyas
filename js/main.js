/* ==========================================================================
   MOHAMMED NIYAS M.N — PORTFOLIO INTERACTIVITY
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initFooterYear();
  initScrollReveal();
  initSegmentedSkillBars();
  initCollectionFilters();
  initWorkModal();
  initExpertiseAccordion();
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

  // Immediately reveal elements near top of page
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function initSegmentedSkillBars() {
  const totalTicks = 28;
  const items = document.querySelectorAll('.skill-meter-item');
  if (!items.length) return;

  items.forEach((item) => {
    const bar = item.querySelector('.segmented-bar');
    if (!bar) return;

    for (let i = 0; i < totalTicks; i += 1) {
      const tick = document.createElement('span');
      tick.className = 'seg-tick';
      bar.appendChild(tick);
    }
  });

  const animateBars = () => {
    items.forEach((item) => {
      const level = Number(item.dataset.level || 0);
      const fillCount = Math.round((level / 100) * totalTicks);
      const ticks = item.querySelectorAll('.seg-tick');

      ticks.forEach((tick, idx) => {
        if (idx < fillCount) {
          setTimeout(() => {
            tick.classList.add('is-filled');
          }, idx * 18);
        }
      });
    });
  };

  const skillsContainer = document.getElementById('skillMeters');
  if (!skillsContainer) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      if (entries[0].isIntersecting) {
        animateBars();
        obs.disconnect();
      }
    },
    { threshold: 0.2 }
  );

  observer.observe(skillsContainer);
}

function initCollectionFilters() {
  const buttons = document.querySelectorAll('.collection-filters .filter-btn');
  const cards = document.querySelectorAll('.collection-card-col');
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

function initWorkModal() {
  const modalEl = document.getElementById('workModal');
  if (!modalEl) return;

  modalEl.addEventListener('show.bs.modal', (event) => {
    const trigger = event.relatedTarget;
    if (!trigger) return;

    const title = trigger.dataset.title || '';
    const category = trigger.dataset.category || '';
    const image = trigger.dataset.image || '';
    const summary = trigger.dataset.summary || '';
    const points = (trigger.dataset.points || '').split('|').filter(Boolean);

    document.getElementById('workModalTitle').textContent = title;
    document.getElementById('workModalCategory').textContent = category;
    const imgEl = document.getElementById('workModalImg');
    imgEl.src = image;
    imgEl.alt = title;
    document.getElementById('workModalSummary').textContent = summary;

    const listEl = document.getElementById('workModalPoints');
    listEl.innerHTML = '';
    points.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      listEl.appendChild(li);
    });
  });
}

function initExpertiseAccordion() {
  const items = document.querySelectorAll('#expertiseAccordion .exp-item');
  if (!items.length) return;

  items.forEach((item) => {
    const trigger = item.querySelector('.exp-trigger');
    const icon = item.querySelector('.exp-icon');
    if (!trigger || !icon) return;

    trigger.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');

      items.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.exp-trigger');
        const otherIcon = other.querySelector('.exp-icon');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherIcon) otherIcon.textContent = '+';
      });

      if (!wasOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        icon.textContent = '−';
      }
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
        // Fallback ignored if clipboard permissions are restricted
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

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const service = document.getElementById('serviceSelect').value;
    const message = document.getElementById('messageInput').value.trim();

    if (!firstName || !email || !message) {
      statusEl.textContent = 'Please fill in your name, email, and message.';
      return;
    }

    const fullName = [firstName, lastName].filter(Boolean).join(' ');
    const subject = encodeURIComponent(`Portfolio Inquiry (${service}) — ${fullName}`);
    const body = encodeURIComponent(
      `Name: ${fullName}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`
    );

    statusEl.textContent = `Thanks, ${firstName}! Opening your email draft to niyaschachu11@gmail.com...`;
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
