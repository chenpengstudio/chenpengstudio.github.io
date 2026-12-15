const rows = [...document.querySelectorAll('[data-slideshow]')];

// ---- Accordion: one project open at a time ----
const setOpen = (row, open) => {
  row.classList.toggle('is-open', open);
  row.querySelector('.row-head').setAttribute('aria-expanded', open);
  row.querySelector('.row-panel').hidden = !open;
};
rows.forEach(row => {
  row.querySelector('.row-head').addEventListener('click', () => {
    const willOpen = !row.classList.contains('is-open');
    rows.forEach(r => setOpen(r, r === row && willOpen));
  });
});

// ---- Slides ----
rows.forEach(root => {
  const slides = [...root.querySelectorAll('.slide')];
  const counter = root.querySelector('.slide-current');
  let cur = 0;
  const show = i => {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('is-active', k === cur));
    if (counter) counter.textContent = cur + 1;
  };
  root.querySelector('.slide-prev')?.addEventListener('click', () => show(cur - 1));
  root.querySelector('.slide-next')?.addEventListener('click', () => show(cur + 1));
  root.querySelector('.row-panel').addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  root.querySelector('.row-panel').setAttribute('tabindex', '0');
});

// ---- Click a slide to view it larger (reuses #lightbox-modal) ----
(() => {
  const modalEl = document.getElementById('lightbox-modal');
  if (!modalEl) return;
  const modal = new bootstrap.Modal(modalEl);
  const content = modalEl.querySelector('.lightbox-content');
  const fsEnlarge = modalEl.querySelector('.btn-fullscreen-enlarge');
  const fsExit = modalEl.querySelector('.btn-fullscreen-exit');

  function open(root, index) {
    const slides = [...root.querySelectorAll('.slide')];
    const multi = slides.length > 1;
    content.innerHTML = `
      <div id="lightboxCarousel" class="carousel slide carousel-fade" data-bs-ride="false">
        <div class="carousel-inner justify-content-center mx-auto">
          ${slides.map((s, i) => `
            <div class="carousel-item${i === index ? ' active' : ''}">
              <img class="d-block img-fluid mx-auto lightbox-img" src="${s.getAttribute('src')}" alt="${s.alt}">
            </div>`).join('')}
        </div>
        ${multi ? `
        <button class="carousel-control-prev" type="button" data-bs-target="#lightboxCarousel" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#lightboxCarousel" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Next</span>
        </button>` : ''}
      </div>`;
    modal.show();
  }

  document.querySelectorAll('[data-slideshow]').forEach(root => {
    const slides = [...root.querySelectorAll('.slide')];
    slides.forEach((s, i) => {
      s.style.cursor = 'zoom-in';
      s.addEventListener('click', () => open(root, i));
    });
  });

  // Fullscreen toggle buttons
  fsEnlarge?.addEventListener('click', e => {
    e.preventDefault();
    modalEl.requestFullscreen?.();
  });
  fsExit?.addEventListener('click', e => {
    e.preventDefault();
    document.exitFullscreen?.();
  });
  document.addEventListener('fullscreenchange', () => {
    const on = !!document.fullscreenElement;
    fsEnlarge?.classList.toggle('d-none', on);
    fsExit?.classList.toggle('d-none', !on);
  });
})();
