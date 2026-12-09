/**
 * @license
 * Kinda Care - Main Interactive Script
 * SPDX-License-Identifier: Apache-2.0
 */

(function() {
  function initKindaCare() {
    // 1. Scroll Progress Bar
    window.addEventListener('scroll', () => {
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      const progressBar = document.getElementById('scrollProgress');
      if (progressBar) {
        progressBar.style.width = scrolled + '%';
      }
    });

    // 2. Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    if (hamburger && navMenu) {
      hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const expanded = hamburger.getAttribute('aria-expanded') === 'true' || false;
        hamburger.setAttribute('aria-expanded', !expanded);
      });

      navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          navMenu.classList.remove('active');
          hamburger.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // 3. Hero Rotating Typewriter
    const rotatingEl = document.getElementById('rotatingText');
    if (rotatingEl) {
      const phrases = [
        "Remembers your child.",
        "Plans the next small step.",
        "Cheers every win.",
        "Connects you to a specialist when needed."
      ];
      
      let phraseIndex = 0;
      let charIndex = 0;
      let isDeleting = false;
      let typingSpeed = 80;

      function typeWriter() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
          rotatingEl.textContent = currentPhrase.substring(0, charIndex - 1);
          charIndex--;
          typingSpeed = 40;
        } else {
          rotatingEl.textContent = currentPhrase.substring(0, charIndex + 1);
          charIndex++;
          typingSpeed = 90;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
          typingSpeed = 2000;
          isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          typingSpeed = 500;
        }

        setTimeout(typeWriter, typingSpeed);
      }

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setTimeout(typeWriter, 1000);
      } else {
        rotatingEl.textContent = phrases[0];
      }
    }

    // 4. Bulletproof Tab Switching using Inline onclick attribute + event listener
    window.switchKindaTab = function(targetTabId, btnElement) {
      const tabBtns = document.querySelectorAll('.tab-btn');
      const tabContents = document.querySelectorAll('.tab-content');

      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      tabContents.forEach(c => {
        c.classList.remove('active');
      });

      if (btnElement) {
        btnElement.classList.add('active');
        btnElement.setAttribute('aria-selected', 'true');
      }

      const targetContent = document.getElementById(targetTabId);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    };

    const tabBtns = document.querySelectorAll('.tab-btn');
    if (tabBtns.length > 0) {
      tabBtns.forEach(btn => {
        const targetTab = btn.getAttribute('data-tab');
        if (targetTab) {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            window.switchKindaTab(targetTab, btn);
          });
        }
      });
    }

    // 5. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
      const questionBtn = item.querySelector('.faq-question');
      if (questionBtn) {
        questionBtn.addEventListener('click', () => {
          const isOpen = item.classList.contains('open');
          faqItems.forEach(other => other.classList.remove('open'));
          if (!isOpen) {
            item.classList.add('open');
            questionBtn.setAttribute('aria-expanded', 'true');
          } else {
            questionBtn.setAttribute('aria-expanded', 'false');
          }
        });
      }
    });

    // 6. Floating WhatsApp Label Fade Out
    const floatLabel = document.getElementById('waFloatLabel');
    if (floatLabel) {
      setTimeout(() => {
        floatLabel.classList.add('fade-out');
      }, 4000);
    }

    // 7. WhatsApp Click Analytics
    const waLinks = document.querySelectorAll('a[href*="wa.me"]');
    waLinks.forEach(link => {
      if (!link.hasAttribute('aria-label')) {
        link.setAttribute('aria-label', 'Chat with Kinda Care on WhatsApp');
      }
      link.addEventListener('click', () => {
        if (window.dataLayer && Array.isArray(window.dataLayer)) {
          window.dataLayer.push({
            event: 'whatsapp_click',
            url: link.href,
            timestamp: new Date().toISOString()
          });
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initKindaCare);
  } else {
    initKindaCare();
  }
})();
