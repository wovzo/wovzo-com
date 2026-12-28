/* =========================================================
   Wovzo – Vanilla JS Interactions (Zero dependencies, CSP-safe)
   ========================================================= */

(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Dynamic footer year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Scroll progress bar, header state & active nav spy
  const progressBar = document.getElementById('progressBar');
  const siteHeader = document.getElementById('siteHeader');
  const navLinks = document.querySelectorAll('.main-nav a');
  const mnavLinks = document.querySelectorAll('.mnav-item');
  const trackedSections = ['ventures', 'vision', 'founder', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
    mnavLinks.forEach((link) => {
      const target = link.getAttribute('data-section');
      if (id === 'vision') {
        link.classList.toggle('is-active', target === 'ventures');
      } else {
        link.classList.toggle('is-active', target === id);
      }
    });
  };

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(1, scrollTop / maxScroll)})`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollTop > 16);
    }

    const marker = scrollTop + window.innerHeight * 0.35;
    let activeId = 'top';
    for (const sec of trackedSections) {
      if (marker >= sec.offsetTop) {
        activeId = sec.id;
      }
    }
    if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 40) {
      activeId = 'contact';
    }
    setActiveNav(activeId);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Subtle hero mouse spotlight
  const heroSpot = document.getElementById('heroSpot');
  const heroSection = document.querySelector('.hero');
  if (heroSpot && heroSection && !prefersReduced) {
    heroSection.addEventListener('pointermove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      heroSpot.style.setProperty('--mx', `${x.toFixed(1)}%`);
      heroSpot.style.setProperty('--my', `${y.toFixed(1)}%`);
    });
  }

  // Hero rotating typewriter
  const twEl = document.getElementById('typewriter');
  const phrases = [
    'influencer marketing',
    'social media growth',
    'software and apps',
    'premium jewellery'
  ];

  if (twEl && !prefersReduced) {
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;

    const tick = () => {
      const current = phrases[phraseIndex];

      if (isDeleting) {
        charIndex -= 1;
        twEl.textContent = current.slice(0, charIndex);
        if (charIndex <= 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          window.setTimeout(tick, 320);
          return;
        }
        window.setTimeout(tick, 36);
      } else {
        charIndex += 1;
        twEl.textContent = current.slice(0, charIndex);
        if (charIndex >= current.length) {
          isDeleting = true;
          window.setTimeout(tick, 1800);
          return;
        }
        window.setTimeout(tick, 68);
      }
    };

    window.setTimeout(tick, 1600);
  }

  // Scroll reveal via IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  // Click-to-copy for phone & email cards
  const toast = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-show');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-show');
    }, 2200);
  };

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy') || '';
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied';
        showToast(`Copied: ${value}`);
        window.setTimeout(() => {
          btn.textContent = 'Copy';
        }, 1600);
      } catch {
        showToast(value);
      }
    });
  });

  // Email Composer Modal (fixes browsers with no default Mail app)
  const emailModal = document.getElementById('emailModal');
  const closeEmailModal = document.getElementById('closeEmailModal');
  const emailForm = document.getElementById('emailForm');
  const senderName = document.getElementById('senderName');
  const emailTopic = document.getElementById('emailTopic');
  const emailMessage = document.getElementById('emailMessage');
  const openMailAppBtn = document.getElementById('openMailAppBtn');
  const copyEmailModalBtn = document.getElementById('copyEmailModalBtn');
  const recipient = 'hello@wovzo.com';

  const buildMailParts = () => {
    const name = (senderName && senderName.value.trim()) || '';
    const topic = (emailTopic && emailTopic.value) || 'General Inquiry';
    const message = (emailMessage && emailMessage.value.trim()) || '';
    const subject = `${topic} – ${name || 'Website Visitor'}`;
    const body = message
      ? `${message}\n\n— ${name || 'Sent from wovzo.com'}`
      : `Hi Wovzo Team,\n\nI'd like to connect regarding ${topic}.\n\n— ${name || 'Sent from wovzo.com'}`;
    return { subject, body };
  };

  const syncMailtoHref = () => {
    if (!openMailAppBtn) return;
    const { subject, body } = buildMailParts();
    openMailAppBtn.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const openModal = () => {
    if (!emailModal) return;
    emailModal.hidden = false;
    document.body.style.overflow = 'hidden';
    syncMailtoHref();
    window.setTimeout(() => senderName && senderName.focus(), 50);
  };

  const closeModal = () => {
    if (!emailModal) return;
    emailModal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-email]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const presetTopic = trigger.getAttribute('data-topic');
      if (presetTopic && emailTopic) {
        emailTopic.value = presetTopic;
      }
      openModal();
    });
  });

  if (closeEmailModal) closeEmailModal.addEventListener('click', closeModal);
  if (emailModal) {
    emailModal.addEventListener('click', (e) => {
      if (e.target === emailModal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && emailModal && !emailModal.hidden) {
      closeModal();
    }
  });

  [senderName, emailTopic, emailMessage].forEach((el) => {
    if (el) el.addEventListener('input', syncMailtoHref);
  });

  if (emailForm) {
    emailForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { subject, body } = buildMailParts();
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      showToast('Opening Gmail composer...');
      closeModal();
    });
  }

  if (copyEmailModalBtn) {
    copyEmailModalBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(recipient);
        showToast(`Copied: ${recipient}`);
      } catch {
        showToast(recipient);
      }
    });
  }
})();
