
(function() {
  const root = document.getElementById('rms-portfolio');
  const container = document.getElementById('projects-container');
  const countStat = document.getElementById('project-count-stat');

  // ====================================================================
  // EDIT PROJECT KAMU DI SINI — tambah/hapus/ubah object di array ini.
  //   title    : nama project (wajib)
  //   category : kategori, misalnya "Web Development" / "Networking"
  //   desc     : deskripsi singkat — apa yang dibangun, masalah apa yang diselesaikan
  //   tags     : array teknologi/tools yang dipakai
  //   link     : link demo/repo (isi '' kalau belum ada)
  //   image    : nama file foto project (taruh di folder yang sama, isi '' kalau belum ada)
  // ====================================================================
  const projects = [
    {
      title: 'Build Topologi Supernet dengan Cisco Packet Tracer',
      category: 'Networking',
      desc: 'merancang infrastruktur jaringan menggunakan Cisco Packet Tracer untuk membangun topologi untuk wilayah semarang',
      tags: ['Cisco Packet Tracer'],
      link: '',
      image: ''
    },
    // { title: 'Project Kedua', category: 'Networking', desc: '...', tags: ['Cisco Packet Tracer'], link: '', image: 'project2.jpg' },
  ];
  // ====================================================================

  function escapeHtml(str) {
    const d = document.createElement('div');
    d.textContent = str || '';
    return d.innerHTML;
  }

  function render() {
    countStat.textContent = projects.length;

    if (projects.length === 0) {
      container.innerHTML = `<p style="color:var(--text-muted)">Belum ada project — tambahin di array "projects" pada bagian &lt;script&gt;.</p>`;
      return;
    }

    const grid = document.createElement('div');
    grid.className = 'projects-grid';

    projects.forEach(p => {
      const card = document.createElement('div');
      card.className = 'project-card';
      const tags = (p.tags || []).map(t => `<span>${escapeHtml(t)}</span>`).join('');
      card.innerHTML = `
        ${p.image ? `<div class="project-img-wrap"><img class="project-img" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" onerror="this.parentElement.style.display='none';"></div>` : ''}
        <div class="p-top">
          <h4>${escapeHtml(p.title)}</h4>
        </div>
        ${p.category ? `<div><span class="project-cat">${escapeHtml(p.category)}</span></div>` : ''}
        ${p.desc ? `<p class="project-desc">${escapeHtml(p.desc)}</p>` : ''}
        ${tags ? `<div class="project-tags">${tags}</div>` : ''}
        ${p.link ? `<a class="project-link" href="${escapeHtml(p.link)}" target="_blank" rel="noopener">Lihat Project →</a>` : ''}
      `;
      grid.appendChild(card);
    });

    container.innerHTML = '';
    container.appendChild(grid);
  }

  render();

  // Smooth scroll for nav anchors
  root.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Scroll reveal
  const revealEls = root.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

})();
