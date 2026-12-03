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
});
