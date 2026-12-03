document.addEventListener('DOMContentLoaded', function () {
  const tocToggle = document.querySelector('.toc-toggle');
  const toc = document.querySelector('.toc');

  if (tocToggle && toc) {
    tocToggle.addEventListener('click', function () {
      const isCollapsed = toc.classList.toggle('collapsed');
      tocToggle.classList.toggle('collapsed', isCollapsed);
      tocToggle.setAttribute('aria-expanded', String(!isCollapsed));
    });
  }

  // Highlight active heading in TOC while scrolling
  const tocLinks = Array.from(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length === 0) return;

  const headingMap = tocLinks
    .map(function (link) {
      const id = decodeURIComponent(link.getAttribute('href').slice(1));
      const heading = document.getElementById(id);
      return heading ? { link: link, heading: heading } : null;
    })
    .filter(Boolean);

  if (headingMap.length === 0) return;

  function setActiveLink(activeLink) {
    tocLinks.forEach(function (link) {
      link.classList.toggle('is-active', link === activeLink);
    });
  }

  function updateActiveHeading() {
    const scrollOffset = 140;
    let current = headingMap[0];

    for (let i = 0; i < headingMap.length; i++) {
      const rect = headingMap[i].heading.getBoundingClientRect();
      if (rect.top <= scrollOffset) {
        current = headingMap[i];
      } else {
        break;
      }
    }

    setActiveLink(current.link);
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          updateActiveHeading();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  updateActiveHeading();
});
