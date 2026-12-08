// Shows a PDF as a column of pages. Pages are drawn only when they come near
// the screen, so long documents open quickly.
(() => {
  const viewer = document.querySelector('.material-viewer');
  if (!viewer || !window.PDFJS) return;

  const status = viewer.querySelector('.material-viewer__status');
  const list = viewer.querySelector('.material-viewer__pages');
  const counter = document.querySelector('.material-counter');
  const current = counter.querySelector('.material-counter__current');
  const total = counter.querySelector('.material-counter__total');

  PDFJS.workerSrc = window.MATERIAL_WORKER;

  const draw = (pdf, holder) => {
    if (holder.dataset.state) return;
    holder.dataset.state = 'drawing';
    pdf.getPage(Number(holder.dataset.page)).then(page => {
      const base = page.getViewport(1);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const scale = (holder.clientWidth / base.width) * ratio;
      const viewport = page.getViewport(scale);
      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      holder.style.aspectRatio = `${base.width} / ${base.height}`;
      const task = page.render({ canvasContext: canvas.getContext('2d'), viewport });
      const done = () => {
        holder.appendChild(canvas);
        holder.dataset.state = 'done';
      };
      (task.promise || task).then(done);
    });
  };

  PDFJS.getDocument(viewer.dataset.pdf).then(pdf => {
    total.textContent = pdf.numPages;
    return pdf.getPage(1).then(first => {
      const size = first.getViewport(1);
      const holders = [];
      for (let number = 1; number <= pdf.numPages; number += 1) {
        const holder = document.createElement('div');
        holder.className = 'material-page-frame';
        holder.dataset.page = number;
        holder.style.aspectRatio = `${size.width} / ${size.height}`;
        holder.setAttribute('role', 'img');
        holder.setAttribute('aria-label', `Page ${number} of ${pdf.numPages}`);
        list.appendChild(holder);
        holders.push(holder);
      }
      status.hidden = true;
      counter.hidden = false;

      const loader = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) draw(pdf, entry.target);
        });
      }, { rootMargin: '800px 0px' });
      const tracker = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) current.textContent = entry.target.dataset.page;
        });
      }, { rootMargin: '-45% 0px -45% 0px' });
      holders.forEach(holder => {
        loader.observe(holder);
        tracker.observe(holder);
      });
    });
  }, () => {
    status.textContent = 'The document could not be loaded. Please try again later.';
  });
})();
