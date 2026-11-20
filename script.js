/**
 * Aulia Anugrah Aziz — Portfolio Interactive Engine
 * Pure Vanilla JavaScript — High Performance, Zero Dependencies
 */

document.addEventListener('DOMContentLoaded', () => {
  // ══════════════════════════════════════════════════════════════════
  // 1. THEME TOGGLE (Dark Default with Light Mode Support)
  // ══════════════════════════════════════════════════════════════════
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;
  const sunIcon = themeToggle?.querySelector('.theme-icon-sun');
  const moonIcon = themeToggle?.querySelector('.theme-icon-moon');

  // Check saved preference or system preference
  const savedTheme = localStorage.getItem('aziz_portfolio_theme');
  if (savedTheme === 'light') {
    body.classList.add('light-theme');
    if (sunIcon) sunIcon.style.display = 'none';
    if (moonIcon) moonIcon.style.display = 'block';
  } else {
    body.classList.remove('light-theme');
    if (sunIcon) sunIcon.style.display = 'block';
    if (moonIcon) moonIcon.style.display = 'none';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLight = body.classList.toggle('light-theme');
      localStorage.setItem('aziz_portfolio_theme', isLight ? 'light' : 'dark');

      if (isLight) {
        if (sunIcon) sunIcon.style.display = 'none';
        if (moonIcon) moonIcon.style.display = 'block';
      } else {
        if (sunIcon) sunIcon.style.display = 'block';
        if (moonIcon) moonIcon.style.display = 'none';
      }
    });
  }

  // ══════════════════════════════════════════════════════════════════
  // 2. SCROLL PROGRESS & SCROLL SPY
  // ══════════════════════════════════════════════════════════════════
  const scrollProgressBar = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('back-to-top');

  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Progress bar width
    if (scrollProgressBar && docHeight > 0) {
      const progress = (scrollTop / docHeight) * 100;
      scrollProgressBar.style.width = `${progress}%`;
    }

    // Scroll spy for navigation
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const targetSection = link.getAttribute('data-section');
      if (targetSection === currentSectionId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ══════════════════════════════════════════════════════════════════
  // 3. MOUSE SPOTLIGHT ON BACKGROUND
  // ══════════════════════════════════════════════════════════════════
  let mouseMoveTimeout;
  window.addEventListener('mousemove', (e) => {
    document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
    document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    body.classList.add('mouse-active');

    clearTimeout(mouseMoveTimeout);
    mouseMoveTimeout = setTimeout(() => {
      body.classList.remove('mouse-active');
    }, 2000);
  }, { passive: true });

  // ══════════════════════════════════════════════════════════════════
  // 4. SKILLS CATEGORY FILTERING
  // ══════════════════════════════════════════════════════════════════
  const skillFilterTabs = document.querySelectorAll('#skill-filters .filter-tab');
  const skillCards = document.querySelectorAll('.skills-grid .skill-card');

  skillFilterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      skillFilterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      skillCards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          requestAnimationFrame(() => {
            card.style.transition = 'all 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ══════════════════════════════════════════════════════════════════
  // 5. PROJECTS CATEGORY FILTERING
  // ══════════════════════════════════════════════════════════════════
  const projectFilterTabs = document.querySelectorAll('#project-filters .filter-tab');
  const projectCards = document.querySelectorAll('.projects-grid .project-card');

  // Trigger initial filter on load (Featured by default)
  function applyProjectFilter(filter) {
    projectCards.forEach(card => {
      const categories = card.getAttribute('data-category') || '';
      if (filter === 'all' || categories.includes(filter)) {
        card.style.display = 'flex';
        card.style.opacity = '0';
        card.style.transform = 'translateY(16px)';
        requestAnimationFrame(() => {
          card.style.transition = 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        });
      } else {
        card.style.display = 'none';
      }
    });
  }

  projectFilterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      projectFilterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.getAttribute('data-filter');
      applyProjectFilter(filter);
    });
  });

  // Apply default active filter
  const initialActiveProjectTab = document.querySelector('#project-filters .filter-tab.active');
  if (initialActiveProjectTab) {
    applyProjectFilter(initialActiveProjectTab.getAttribute('data-filter'));
  }

  // ══════════════════════════════════════════════════════════════════
  // 6. PROJECT CARDS INTERACTION & IMAGE PREVIEW MODAL
  // ══════════════════════════════════════════════════════════════════
  const imageModal = document.getElementById('image-modal');
  const modalPreviewImg = document.getElementById('modal-preview-img');
  const modalImgCaption = document.getElementById('modal-img-caption');
  const closeImageModalBtn = document.getElementById('close-image-modal-btn');

  function openImageModal(src, caption) {
    if (imageModal && modalPreviewImg) {
      modalPreviewImg.src = src;
      modalPreviewImg.alt = caption || 'Project Preview';
      if (modalImgCaption) modalImgCaption.textContent = caption || '';
      imageModal.style.display = 'flex';
      requestAnimationFrame(() => imageModal.classList.add('active'));
    }
  }

  function closeImageModal() {
    if (imageModal) {
      imageModal.classList.remove('active');
      imageModal.addEventListener('transitionend', () => {
        if (!imageModal.classList.contains('active')) {
          imageModal.style.display = 'none';
          if (modalPreviewImg) modalPreviewImg.src = '';
        }
      }, { once: true });
    }
  }

  if (closeImageModalBtn) {
    closeImageModalBtn.addEventListener('click', closeImageModal);
  }

  if (imageModal) {
    imageModal.addEventListener('click', (e) => {
      if (e.target === imageModal) closeImageModal();
    });
  }

  // Click on project card handles both link redirection & modal triggers
  const projectsGrid = document.getElementById('projects-grid');
  if (projectsGrid) {
    projectsGrid.addEventListener('click', (e) => {
      // If clicking preview button or thumbnail directly
      const previewTrigger = e.target.closest('.preview-trigger');
      if (previewTrigger) {
        e.preventDefault();
        e.stopPropagation();
        const previewSrc = previewTrigger.getAttribute('data-preview');
        const caption = previewTrigger.getAttribute('data-caption');
        openImageModal(previewSrc, caption);
        return;
      }

      const imgClick = e.target.closest('.project-thumbnail img');
      if (imgClick) {
        e.preventDefault();
        e.stopPropagation();
        const card = imgClick.closest('.project-card');
        const cardTitle = card ? card.querySelector('h4')?.textContent : 'Project Preview';
        openImageModal(imgClick.src, cardTitle);
        return;
      }

      // Otherwise navigate to project URL
      const card = e.target.closest('.project-card');
      if (card) {
        const targetUrl = card.getAttribute('data-url');
        if (targetUrl) {
          window.open(targetUrl, '_blank', 'noopener,noreferrer');
        }
      }
    });
  }

  // ══════════════════════════════════════════════════════════════════
  // 7. SHOW MORE / SHOW LESS TIMELINE TOGGLE
  // ══════════════════════════════════════════════════════════════════
  const toggleExpBtn = document.getElementById('toggle-exp-btn');
  const expItemsMore = document.querySelectorAll('.timeline-card.timeline-more');
  const toggleExpIcon = document.getElementById('toggle-exp-icon');

  if (toggleExpBtn) {
    let isExpanded = false;
    toggleExpBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      expItemsMore.forEach(item => {
        item.style.display = isExpanded ? 'block' : 'none';
      });

      const span = toggleExpBtn.querySelector('span');
      if (span) span.innerText = isExpanded ? 'Show Less Experience' : 'Show More Experience';
      if (toggleExpIcon) toggleExpIcon.style.transform = isExpanded ? 'rotate(180deg)' : 'rotate(0deg)';
    });
  }

  // ══════════════════════════════════════════════════════════════════
  // 8. DOCK TEXT INTERACTIVE WAVE ON LOAD
  // ══════════════════════════════════════════════════════════════════
  const dockSpans = document.querySelectorAll('.dock-text span');
  if (dockSpans.length > 0) {
    setTimeout(() => {
      dockSpans.forEach((span, index) => {
        setTimeout(() => {
          span.style.transform = 'scale(1.4) translateY(-6px)';
          span.style.color = '#06b6d4';
          setTimeout(() => {
            span.style.transform = '';
            span.style.color = '';
          }, 240);
        }, index * 80);
      });
    }, 500);
  }

  // ══════════════════════════════════════════════════════════════════
  // 9. CONTACT MODAL TOGGLE
  // ══════════════════════════════════════════════════════════════════
  const contactToggle = document.getElementById('contact-toggle');
  const contactModal = document.getElementById('contact-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');

  function openContactModal() {
    if (contactModal) {
      contactModal.style.display = 'flex';
      requestAnimationFrame(() => contactModal.classList.add('active'));
    }
  }

  function closeContactModal() {
    if (contactModal) {
      contactModal.classList.remove('active');
      contactModal.addEventListener('transitionend', () => {
        if (!contactModal.classList.contains('active')) {
          contactModal.style.display = 'none';
        }
      }, { once: true });
    }
  }

  if (contactToggle) contactToggle.addEventListener('click', openContactModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeContactModal);
  if (contactModal) {
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) closeContactModal();
    });
  }

  // Escape key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (contactModal && contactModal.classList.contains('active')) closeContactModal();
      if (imageModal && imageModal.classList.contains('active')) closeImageModal();
    }
  });

  // ══════════════════════════════════════════════════════════════════
  // 10. CONTACT FORM SUBMISSION & TOAST NOTIFICATION
  // ══════════════════════════════════════════════════════════════════
  const contactForm = document.getElementById('contact-form');
  const hiddenIp = document.getElementById('hidden_ip');
  const hiddenLocation = document.getElementById('hidden_location');
  const hiddenDevice = document.getElementById('hidden_device');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  if (hiddenDevice) {
    hiddenDevice.value = `${navigator.userAgent || 'Unknown'} (${window.innerWidth}x${window.innerHeight})`;
  }

  // Asynchronous telemetry for metadata
  if (hiddenIp || hiddenLocation) {
    fetch('https://ipapi.co/json/')
      .then(res => res.json())
      .then(data => {
        if (hiddenIp && data.ip) hiddenIp.value = data.ip;
        if (hiddenLocation && data.city && data.country_name) {
          hiddenLocation.value = `${data.city}, ${data.country_name}`;
        }
      })
      .catch(() => {
        if (hiddenLocation) hiddenLocation.value = 'Unknown Location';
      });
  }

  function showToast(message, type = 'success') {
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'toast-container';
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? '✓' : '✕';
    toast.innerHTML = `<span style="font-weight: 800;">${icon}</span> <span>${message}</span>`;

    toastContainer.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
      toast.classList.remove('show');
      toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, 4500);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const messageInput = document.getElementById('message-input');
      const message = messageInput ? messageInput.value.trim() : '';

      if (!message) {
        showToast('Your message cannot be empty.', 'error');
        return;
      }

      const originalBtnHTML = submitBtn ? submitBtn.innerHTML : 'Send Message';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Sending...</span>`;
      }

      if (formStatus) {
        formStatus.style.display = 'none';
        formStatus.className = 'form-status';
      }

      const payload = {
        message: message,
        Sender_IP: hiddenIp ? hiddenIp.value : '',
        Sender_Location: hiddenLocation ? hiddenLocation.value : '',
        Sender_Device: hiddenDevice ? hiddenDevice.value : ''
      };

      try {
        const targetUrl = "https://portfolio-email-server-plum.vercel.app" + (contactForm.getAttribute('action') || '/api/send-email');
        const response = await fetch(targetUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.ok && result.success) {
          const successMsg = result.message || 'Thank you! Your message was sent successfully.';
          showToast(successMsg, 'success');
          if (formStatus) {
            formStatus.textContent = successMsg;
            formStatus.className = 'form-status success';
            formStatus.style.display = 'block';
          }
          if (messageInput) messageInput.value = '';
        } else {
          const errorMsg = result.error || 'Failed to send message. Please try again.';
          showToast(errorMsg, 'error');
          if (formStatus) {
            formStatus.textContent = errorMsg;
            formStatus.className = 'form-status error';
            formStatus.style.display = 'block';
          }
        }
      } catch (err) {
        console.error('Error submitting form:', err);
        const failMsg = 'Connection error. Please try connecting via LinkedIn or GitHub.';
        showToast(failMsg, 'error');
        if (formStatus) {
          formStatus.textContent = failMsg;
          formStatus.className = 'form-status error';
          formStatus.style.display = 'block';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
        }
      }
    });
  }
});
