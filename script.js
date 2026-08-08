const skillTabs = document.querySelectorAll(".skill-tab");
const skillPanes = document.querySelectorAll(".skill-pane")

skillTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    console.log("Triggered");
    skillTabs.forEach(t => t.classList.remove("active"));
    skillPanes.forEach(p => p.classList.remove("active"));

    tab.classList.add("active");
    const targetId = tab.getAttribute("data-target");
    const targetPane = document.getElementById(targetId);
    if (targetPane) {
      targetPane.classList.add("active");
    }
  })
})

const projectTabs = document.querySelectorAll(".project-tab");
const projectPanes = document.querySelectorAll(".project-pane")

projectTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    console.log("Triggered");
    projectTabs.forEach(t => t.classList.remove("active"));
    projectPanes.forEach(p => p.classList.remove("active"));

    tab.classList.add("active");
    const targetId = tab.getAttribute("data-target");
    const targetPane = document.getElementById(targetId);
    if (targetPane) {
      targetPane.classList.add("active");
    }
  })
})

// Project Card & Image Modal Logic
const projectsContainer = document.querySelector('.projects-container');
const imageModal = document.getElementById('image-modal');
const modalPreviewImg = document.getElementById('modal-preview-img');
const modalImgCaption = document.getElementById('modal-img-caption');
const closeImageModalBtn = document.getElementById('close-image-modal-btn');

function openImageModal(src, alt) {
  if (imageModal && modalPreviewImg) {
    modalPreviewImg.src = src;
    modalPreviewImg.alt = alt || 'Project Image Preview';
    if (modalImgCaption) {
      modalImgCaption.textContent = alt || '';
    }
    imageModal.style.display = 'flex';
    requestAnimationFrame(() => {
      imageModal.classList.add('active');
    });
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

if (projectsContainer) {
  projectsContainer.addEventListener('click', (e) => {
    // If the click is on the project image, open image modal
    const img = e.target.closest('.project-img');
    if (img) {
      e.stopPropagation();
      openImageModal(img.src, img.alt);
      return;
    }

    // Otherwise, redirect to individual repo URL in new tab
    const card = e.target.closest('.project-pane > div');
    if (card) {
      const targetUrl = card.getAttribute('data-url') || 'https://github.com/auli-aziz';
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }
  });
}

if (closeImageModalBtn) {
  closeImageModalBtn.addEventListener('click', closeImageModal);
}

if (imageModal) {
  imageModal.addEventListener('click', (e) => {
    if (e.target === imageModal) {
      closeImageModal();
    }
  });
}

// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark-theme');
  if (themeToggle) {
    themeToggle.querySelector('.theme-icon-moon').style.display = 'none';
    themeToggle.querySelector('.theme-icon-sun').style.display = 'block';
  }
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    const moonIcon = themeToggle.querySelector('.theme-icon-moon');
    const sunIcon = themeToggle.querySelector('.theme-icon-sun');
    
    if (body.classList.contains('dark-theme')) {
      localStorage.setItem('theme', 'dark');
      moonIcon.style.display = 'none';
      sunIcon.style.display = 'block';
    } else {
      localStorage.setItem('theme', 'light');
      moonIcon.style.display = 'block';
      sunIcon.style.display = 'none';
    }
  });
}

// Auto fill metadata & Contact Form Submission
const contactForm = document.getElementById('contact-form');
const hiddenIp = document.getElementById('hidden_ip');
const hiddenLocation = document.getElementById('hidden_location');
const hiddenDevice = document.getElementById('hidden_device');
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

if (hiddenDevice) {
  hiddenDevice.value = `${navigator.userAgent || 'Unknown'} (${window.innerWidth}x${window.innerHeight})`;
}

// Fetch IP & Location asynchronously for metadata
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

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const messageInput = document.getElementById('message-input');
    const message = messageInput ? messageInput.value.trim() : '';

    if (!message) {
      showStatus('Your message cannot be empty.', 'error');
      return;
    }

    const originalBtnText = submitBtn ? submitBtn.innerText : 'Send';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerText = 'Sending...';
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
      const targetUrl = "https://portfolio-email-server-plum.vercel.app" + contactForm.getAttribute('action') || '/api/send-email';
      const response = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        showStatus(result.message || 'Your message was sent successfully!', 'success');
        if (messageInput) messageInput.value = '';
      } else {
        showStatus(result.error || 'Failed to send message. Please try again.', 'error');
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      showStatus('Connection error. Please ensure server is configured and running.', 'error');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerText = originalBtnText;
      }
    }
  });
}

function showStatus(text, type) {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const iconSvg = type === 'success'
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;

  toast.innerHTML = `
    <span class="toast-icon">${iconSvg}</span>
    <span>${text}</span>
  `;

  toastContainer.appendChild(toast);

  // Trigger enter transition
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // Auto dismiss after 4 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    toast.addEventListener('transitionend', () => {
      toast.remove();
    }, { once: true });
  }, 4000);
}

// Toggle Experience Items (Show More / Show Less)
const toggleExpBtn = document.getElementById('toggle-exp-btn');
const expItemsMore = document.querySelectorAll('.timeline-item.timeline-more');
const toggleExpIcon = document.getElementById('toggle-exp-icon');

if (toggleExpBtn) {
  let isExpanded = false;
  toggleExpBtn.addEventListener('click', () => {
    isExpanded = !isExpanded;
    expItemsMore.forEach(item => {
      item.style.display = isExpanded ? 'block' : 'none';
    });

    const span = toggleExpBtn.querySelector('span');
    if (span) span.innerText = isExpanded ? 'Show Less' : 'Show More';
    if (toggleExpIcon) toggleExpIcon.style.transform = isExpanded ? 'rotate(180deg)' : 'rotate(0deg)';
  });
}

// Initial Dock Text Wave Animation on Load
const dockText = document.querySelector('.dock-text');
if (dockText) {
  const spans = Array.from(dockText.querySelectorAll('span'));
  let waveTimeoutIds = [];

  function clearDockClasses() {
    spans.forEach(span => {
      span.classList.remove('dock-hover', 'dock-neighbor-1', 'dock-neighbor-2');
    });
  }

  function stopWave() {
    waveTimeoutIds.forEach(id => clearTimeout(id));
    waveTimeoutIds = [];
    clearDockClasses();
  }

  // Stop wave if user hovers over dock text
  dockText.addEventListener('mouseenter', stopWave, { once: true });

  // Trigger left-to-right wave animation shortly after page load
  setTimeout(() => {
    spans.forEach((_, index) => {
      const timeoutId = setTimeout(() => {
        clearDockClasses();

        // Target span
        spans[index].classList.add('dock-hover');

        // Immediate neighbors (distance 1)
        if (spans[index - 1]) spans[index - 1].classList.add('dock-neighbor-1');
        if (spans[index + 1]) spans[index + 1].classList.add('dock-neighbor-1');

        // 2nd neighbors (distance 2)
        if (spans[index - 2]) spans[index - 2].classList.add('dock-neighbor-2');
        if (spans[index + 2]) spans[index + 2].classList.add('dock-neighbor-2');

        // Clear after final span finishes
        if (index === spans.length - 1) {
          const finalTimeout = setTimeout(clearDockClasses, 250);
          waveTimeoutIds.push(finalTimeout);
        }
      }, index * 90);

      waveTimeoutIds.push(timeoutId);
    });
  }, 400);
}

// Contact Modal Open/Close Logic
const contactToggle = document.getElementById('contact-toggle');
const contactModal = document.getElementById('contact-modal');
const closeModalBtn = document.getElementById('close-modal-btn');

function openContactModal() {
  if (contactModal) {
    contactModal.style.display = 'flex';
    requestAnimationFrame(() => {
      contactModal.classList.add('active');
    });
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

if (contactToggle) {
  contactToggle.addEventListener('click', openContactModal);
}

if (closeModalBtn) {
  closeModalBtn.addEventListener('click', closeContactModal);
}

if (contactModal) {
  contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) {
      closeContactModal();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (contactModal && contactModal.classList.contains('active')) {
      closeContactModal();
    }
    if (imageModal && imageModal.classList.contains('active')) {
      closeImageModal();
    }
  }
});

// Hero Background Cursor Follow Animation
const heroSection = document.querySelector('.hero');
if (heroSection) {
  let glowEl = heroSection.querySelector('.hero-bg-glow');
  if (!glowEl) {
    glowEl = document.createElement('div');
    glowEl.className = 'hero-bg-glow';
    glowEl.setAttribute('aria-hidden', 'true');
    heroSection.insertBefore(glowEl, heroSection.firstChild);
  }

  let targetX = heroSection.clientWidth / 2;
  let targetY = heroSection.clientHeight / 2;
  let currentX = targetX;
  let currentY = targetY;
  let isAnimating = false;

  // Set default initial center position
  heroSection.style.setProperty('--mouse-x', `${currentX}px`);
  heroSection.style.setProperty('--mouse-y', `${currentY}px`);

  function animateGlow() {
    // Smooth lerp (0.15 for responsive silky feel)
    currentX += (targetX - currentX) * 0.15;
    currentY += (targetY - currentY) * 0.15;

    heroSection.style.setProperty('--mouse-x', `${currentX.toFixed(1)}px`);
    heroSection.style.setProperty('--mouse-y', `${currentY.toFixed(1)}px`);

    if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
      requestAnimationFrame(animateGlow);
    } else {
      isAnimating = false;
    }
  }

  function handlePointerMove(e) {
    heroSection.classList.add('hero-hovered');
    const rect = heroSection.getBoundingClientRect();
    targetX = e.clientX - rect.left;
    targetY = e.clientY - rect.top;

    if (!isAnimating) {
      isAnimating = true;
      requestAnimationFrame(animateGlow);
    }
  }

  function handlePointerLeave(e) {
    const rect = heroSection.getBoundingClientRect();
    if (
      !e.relatedTarget ||
      e.clientX <= rect.left ||
      e.clientX >= rect.right ||
      e.clientY <= rect.top ||
      e.clientY >= rect.bottom
    ) {
      heroSection.classList.remove('hero-hovered');
    }
  }

  heroSection.addEventListener('pointermove', handlePointerMove);
  heroSection.addEventListener('mousemove', handlePointerMove);
  heroSection.addEventListener('pointerenter', handlePointerMove);
  heroSection.addEventListener('mouseenter', handlePointerMove);
  heroSection.addEventListener('pointerleave', handlePointerLeave);
  heroSection.addEventListener('mouseleave', handlePointerLeave);
}