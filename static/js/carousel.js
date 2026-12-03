document.addEventListener('DOMContentLoaded', function () {
  const carousels = document.querySelectorAll('[data-carousel]');

  carousels.forEach(function (root) {
    const track = root.querySelector('[data-carousel-track]');
    const prevBtn = root.querySelector('[data-carousel-prev]');
    const nextBtn = root.querySelector('[data-carousel-next]');
    const dotsContainer = root.querySelector('[data-carousel-dots]');
    const controls = root.querySelector('.carousel-controls');

    if (!track) return;

    const cards = Array.from(track.children);
    if (cards.length === 0) return;

    function getStep() {
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.columnGap || style.gap) || 20;
      return cards[0].getBoundingClientRect().width + gap;
    }

    // Build pagination dots
    const dots = [];
    if (dotsContainer && cards.length > 1) {
      cards.forEach(function (card, index) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (index === 0 ? ' is-active' : '');
        dot.setAttribute('aria-label', 'Ir para destaque ' + (index + 1));
        dot.addEventListener('click', function () {
          track.scrollTo({
            left: index * getStep(),
            behavior: 'smooth'
          });
        });
        dotsContainer.appendChild(dot);
        dots.push(dot);
      });
    }

    function updateState() {
      const maxScroll = track.scrollWidth - track.clientWidth;
      const isScrollable = maxScroll > 4;

      if (controls) {
        controls.style.display = isScrollable ? 'flex' : 'none';
      }
      if (dotsContainer) {
        dotsContainer.style.display = isScrollable ? 'flex' : 'none';
      }

      if (prevBtn) {
        prevBtn.disabled = track.scrollLeft <= 2;
      }
      if (nextBtn) {
        nextBtn.disabled = track.scrollLeft >= maxScroll - 2;
      }

      if (dots.length > 0 && isScrollable) {
        const step = getStep();
        let activeIndex = Math.round(track.scrollLeft / step);
        if (track.scrollLeft >= maxScroll - 4) {
          activeIndex = dots.length - 1;
        }
        activeIndex = Math.max(0, Math.min(activeIndex, dots.length - 1));

        dots.forEach(function (dot, idx) {
          dot.classList.toggle('is-active', idx === activeIndex);
        });
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        track.scrollBy({ left: -getStep(), behavior: 'smooth' });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        track.scrollBy({ left: getStep(), behavior: 'smooth' });
      });
    }

    let ticking = false;
    track.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          window.requestAnimationFrame(function () {
            updateState();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );

    window.addEventListener('resize', updateState);
    updateState();
  });
});
