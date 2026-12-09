(() => {
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.reel-dot'));
  const captionEl = document.getElementById('reel-caption');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeIndex = 0;
  let timerId = null;

  function showSlide(index) {
    if (!slides.length) return;
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, idx) => {
      slide.classList.toggle('is-active', idx === activeIndex);
    });
    dots.forEach((dot, idx) => {
      const selected = idx === activeIndex;
      dot.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
    const nextCaption = slides[activeIndex].getAttribute('data-label');
    if (captionEl && nextCaption) {
      captionEl.textContent = nextCaption;
    }
  }

  function startAutoReel() {
    if (reducedMotion || slides.length < 2) return;
    stopAutoReel();
    timerId = window.setInterval(() => {
      showSlide(activeIndex + 1);
    }, 4800);
  }

  function stopAutoReel() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      stopAutoReel();
      startAutoReel();
    });
  });

  startAutoReel();

  // Floating bottom dock visibility once primary hero CTA leaves viewport
  const heroCta = document.getElementById('hero-primary-cta');
  const floatingDock = document.getElementById('floating-dock');

  if (heroCta && floatingDock && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const shouldShow = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          floatingDock.classList.toggle('is-visible', shouldShow);
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(heroCta);
  }

  // Native Web Share / WhatsApp relational invitation helper
  const shareButtons = document.querySelectorAll('.js-share-invite');
  shareButtons.forEach((btn) => {
    btn.addEventListener('click', async (event) => {
      const shareText =
        'Bora pra CONF’27 da Comunidade Santíssima Trindade? "Há Profecias!" (1Cor 14,3) — dias 23 e 24 de janeiro em Gravatá/PE. Olha o que vai rolar e garante teu ingresso:';
      const symplaUrl =
        'https://www.sympla.com.br/evento/conferencia-jovem-santissima-trindade/3665955?share_id=whatsapp';

      if (navigator.share) {
        event.preventDefault();
        try {
          await navigator.share({
            title: 'CONF’27 — Há Profecias! | Comunidade Santíssima Trindade',
            text: shareText,
            url: window.location.href.startsWith('http') ? window.location.href : symplaUrl
          });
        } catch (_) {
          // User dismissed share sheet; no action needed.
        }
      }
    });
  });
})();
