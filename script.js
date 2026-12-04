(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('#hero-video');
  const heroToggle = document.querySelector('#hero-toggle');
  const videos = [...document.querySelectorAll('video')];
  const demonstrations = videos.filter(video => video !== hero);
  let heroPausedByUser = false;
  let heroVisible = false;

  function pauseOthers(active) {
    videos.forEach(video => { if (video !== active) video.pause(); });
  }
  function attachSource(video) {
    const source = video.querySelector('source[data-src]');
    if (source) {
      source.src = source.dataset.src;
      source.removeAttribute('data-src');
      video.load();
    }
  }
  function updateHeroButton() {
    heroToggle.setAttribute('aria-label', `${hero.paused ? 'Play' : 'Pause'} background video`);
    heroToggle.querySelector('.toggle-label').textContent = hero.paused ? 'Play' : 'Pause';
    heroToggle.querySelector('.play-glyph').textContent = hero.paused ? '▶' : 'Ⅱ';
  }
  function playHero() {
    attachSource(hero);
    hero.play().catch(updateHeroButton);
  }
  videos.forEach(video => video.addEventListener('play', () => pauseOthers(video)));
  hero.addEventListener('play', updateHeroButton);
  hero.addEventListener('pause', updateHeroButton);
  heroToggle.addEventListener('click', () => {
    if (hero.paused) {
      pauseOthers(hero);
      heroPausedByUser = false;
      playHero();
    } else {
      heroPausedByUser = true;
      hero.pause();
    }
  });
  const canAutoplay = () => !reducedMotion.matches && !navigator.connection?.saveData &&
    !heroPausedByUser && !document.hidden && demonstrations.every(video => video.paused || video.ended);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      if (heroVisible && canAutoplay()) playHero();
      else hero.pause();
    }, { threshold: 0.12 }).observe(hero);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) videos.forEach(video => video.pause());
    else if (heroVisible && canAutoplay()) playHero();
  });
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) hero.pause(); });

  document.querySelectorAll('[data-gallery]').forEach(gallery => {
    const player = gallery.querySelector('video');
    const panel = gallery.querySelector('[role="tabpanel"]');
    const choices = [...gallery.querySelectorAll('[data-clip]')];
    function selectClip(choice) {
      player.pause();
      choices.forEach(item => {
        const selected = item === choice;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', choice.id);
      player.poster = choice.dataset.poster;
      player.setAttribute('aria-label', choice.dataset.label);
      player.querySelector('source').src = choice.dataset.clip;
      player.querySelector('a').href = choice.dataset.clip;
      player.load();
      pauseOthers(player);
      player.play().catch(() => { /* Native controls remain available if autoplay is restricted. */ });
      choice.scrollIntoView({block:'nearest', inline:'nearest', behavior:reducedMotion.matches ? 'instant' : 'smooth'});
    }
    choices.forEach((choice, index) => {
      choice.addEventListener('click', () => selectClip(choice));
      choice.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % choices.length;
        if (event.key === 'ArrowLeft') next = (index + choices.length - 1) % choices.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = choices.length - 1;
        if (next !== undefined) {
          event.preventDefault();
          choices[next].focus({preventScroll:true});
          selectClip(choices[next]);
        }
      });
    });
  });

  const dialog = document.querySelector('#figure-dialog');
  document.querySelectorAll('[data-zoom]').forEach(link => {
    link.addEventListener('click', (event) => {
      if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = document.querySelector('#figure-image');
      image.src = link.dataset.zoom;
      image.alt = link.querySelector('img').alt;
      document.querySelector('#figure-caption').textContent = link.dataset.caption;
      dialog.showModal();
      document.body.style.overflow = 'hidden';
      document.querySelector('.dialog-image-wrap').scrollTo(0, 0);
    });
  });
  const closeFigure = () => dialog.close();
  document.querySelector('#close-figure').addEventListener('click', closeFigure);
  dialog.addEventListener('click', (event) => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) closeFigure();
  });
  dialog.addEventListener('close', () => { document.body.style.overflow = ''; });

  const copyButton = document.querySelector('#copy-citation');
  let copyTimer;
  copyButton.addEventListener('click', async () => {
    const citation = document.querySelector('#bibtex').textContent;
    const status = document.querySelector('#copy-status');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(citation);
      copyButton.querySelector('span').textContent = 'Copied';
      status.textContent = 'Citation copied to clipboard.';
    } catch {
      const code = document.querySelector('#bibtex');
      const details = code.closest('details');
      if (details) details.open = true;
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges(); selection.addRange(range);
      copyButton.querySelector('span').textContent = 'Text selected';
      status.textContent = 'Citation selected. Use your browser’s copy command or download the BibTeX file.';
    }
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { copyButton.querySelector('span').textContent = 'Copy citation'; }, 2500);
  });

  if ('IntersectionObserver' in window) {
    const navLinks = [...document.querySelectorAll('.nav-links a')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.hash === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, {rootMargin:'-15% 0px -60% 0px'});
    navLinks.forEach(link => observer.observe(document.querySelector(link.hash)));
    observer.observe(document.querySelector('.hero'));
  }
})();
