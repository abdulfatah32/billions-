async function loadGallery(){
  const res = await fetch('images.json');
  const imgs = await res.json();
  const gallery = document.getElementById('gallery');
  imgs.forEach(it => {
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = `
      <img src="images/${it.filename}" alt="${it.title || it.filename}" loading="lazy" />
      <div class="meta"><strong>${it.title || ''}</strong></div>
      <div class="actions">
        <a class="btn" href="images/${it.filename}" target="_blank" rel="noopener">View</a>
        <a class="btn secondary" href="images/${it.filename}" download>Download</a>
      </div>
    `;
    gallery.appendChild(el);
  });
}

loadGallery();