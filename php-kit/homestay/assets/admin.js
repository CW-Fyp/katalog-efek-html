// Carta dashboard admin
(function () {
  const d = window.DASH;
  if (!d || !window.Chart) return;
  Chart.defaults.font.family = '"Plus Jakarta Sans", system-ui, sans-serif';
  Chart.defaults.color = '#66746e';
  const emerald = '#176b53', gold = '#c9a24a';
  const rm = (v) => 'RM ' + Number(v).toLocaleString('ms-MY');

  const ctx = document.getElementById('revChart').getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 300);
  grad.addColorStop(0, 'rgba(201,162,74,.95)'); grad.addColorStop(1, 'rgba(201,162,74,.35)');
  new Chart(ctx, {
    data: {
      labels: d.labels,
      datasets: [
        { type: 'bar', label: 'Hasil disahkan', data: d.revenue, backgroundColor: grad, borderRadius: 8, yAxisID: 'y', order: 2 },
        { type: 'line', label: 'Bil. tempahan', data: d.count, borderColor: emerald, backgroundColor: emerald, tension: .4, pointRadius: 4, borderWidth: 3, yAxisID: 'y1', order: 1 },
      ],
    },
    options: {
      maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
      plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: (c) => c.dataset.yAxisID === 'y' ? ' ' + rm(c.raw) : ` ${c.raw} tempahan` } } },
      scales: {
        y: { grid: { color: '#f0ece2' }, ticks: { callback: (v) => 'RM' + (v >= 1000 ? v / 1000 + 'k' : v) } },
        y1: { position: 'right', grid: { display: false }, beginAtZero: true },
        x: { grid: { display: false } },
      },
    },
  });

  new Chart(document.getElementById('statusChart'), {
    type: 'doughnut',
    data: { labels: ['Disahkan', 'Menunggu', 'Dibatalkan'], datasets: [{ data: d.status, backgroundColor: [emerald, gold, '#c9c4b8'], borderWidth: 0, hoverOffset: 10 }] },
    options: { maintainAspectRatio: false, cutout: '68%', plugins: { legend: { position: 'bottom' } } },
  });

  new Chart(document.getElementById('catChart'), {
    type: 'bar',
    data: { labels: d.catL, datasets: [{ data: d.catV, backgroundColor: ['#0b3b2e', '#176b53', '#2f8a6d', '#c9a24a', '#e6c97e', '#a8832f'], borderRadius: 6 }] },
    options: { indexAxis: 'y', maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ' ' + rm(c.raw) } } },
      scales: { x: { grid: { color: '#f0ece2' }, ticks: { callback: (v) => 'RM' + v / 1000 + 'k' } }, y: { grid: { display: false } } } },
  });
})();
