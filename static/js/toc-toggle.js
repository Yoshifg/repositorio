document.addEventListener('DOMContentLoaded', function() {
  const tocToggle = document.querySelector('.toc-toggle');
  const toc = document.querySelector('.toc');

  if (tocToggle && toc) {
    tocToggle.addEventListener('click', function() {
      toc.classList.toggle('collapsed');
      tocToggle.classList.toggle('collapsed');
    });
  }
});