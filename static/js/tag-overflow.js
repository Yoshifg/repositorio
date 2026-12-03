document.addEventListener('DOMContentLoaded', function () {
  const lists = Array.from(document.querySelectorAll('[data-tag-list]'));
  if (lists.length === 0) return;

  function fitTagList(list) {
    // Remove previous "+N" badge if present
    const oldMore = list.querySelector('.tag-pill--more');
    if (oldMore) oldMore.remove();

    const pills = Array.from(list.querySelectorAll('.tag-pill'));
    if (pills.length === 0) return;

    // Reset visibility to measure natural widths
    pills.forEach(function (pill) {
      pill.hidden = false;
      pill.style.flexShrink = '0';
    });

    const availableWidth = list.clientWidth;
    if (availableWidth <= 0) return;

    const style = window.getComputedStyle(list);
    const gap = parseFloat(style.columnGap || style.gap) || 8;

    const widths = pills.map(function (pill) {
      return pill.getBoundingClientRect().width;
    });

    const totalWidth =
      widths.reduce(function (sum, w) {
        return sum + w;
      }, 0) +
      gap * (pills.length - 1);

    // Everything fits cleanly as-is
    if (totalWidth <= availableWidth + 1) {
      pills.forEach(function (pill) {
        pill.style.flexShrink = '';
      });
      return;
    }

    // Measure "+N" badge width accurately
    const moreBadge = document.createElement('span');
    moreBadge.className = 'tag-pill tag-pill--more';
    moreBadge.textContent = '+' + pills.length;
    list.appendChild(moreBadge);
    const moreWidth = moreBadge.getBoundingClientRect().width;

    let usedWidth = 0;
    let visibleCount = 0;

    for (let i = 0; i < pills.length; i++) {
      const nextWidth = (visibleCount > 0 ? gap : 0) + widths[i];
      const remainingAfterThis = pills.length - (i + 1);
      const neededMoreWidth = remainingAfterThis > 0 ? gap + moreWidth : 0;

      if (visibleCount === 0 || usedWidth + nextWidth + neededMoreWidth <= availableWidth + 1) {
        usedWidth += nextWidth;
        visibleCount++;
      } else {
        break;
      }
    }

    const hiddenNames = [];
    pills.forEach(function (pill, index) {
      if (index >= visibleCount) {
        pill.hidden = true;
        hiddenNames.push(pill.textContent.trim());
      } else {
        // Allow graceful ellipsis only if the single visible pill exceeds container width
        pill.style.flexShrink = visibleCount === 1 ? '1' : '0';
      }
    });

    if (hiddenNames.length > 0) {
      moreBadge.textContent = '+' + hiddenNames.length;
      moreBadge.title = hiddenNames.join(', ');
      moreBadge.setAttribute(
        'aria-label',
        'Mais ' + hiddenNames.length + ' tags: ' + hiddenNames.join(', ')
      );
    } else {
      moreBadge.remove();
    }
  }

  function fitAll() {
    lists.forEach(fitTagList);
  }

  fitAll();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitAll);
  }

  let resizeTimer;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(fitAll, 80);
  });
});
