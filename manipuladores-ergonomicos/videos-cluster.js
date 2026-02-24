// videos-cluster.js
// Carga dinámica de videos embebidos en cada cluster

const clusterVideos = {
  sacos: [
    'https://www.youtube.com/embed/iYBzD5xJKUA',
    'https://www.youtube.com/embed/inHe9M4KL1Q',
    'https://www.youtube.com/embed/u1LDkDdgWBs'
  ],
  cajas: [
    'https://www.youtube.com/embed/ZIlcO4MYBKo',
    'https://www.youtube.com/embed/07pbOgTbmM0',
    'https://www.youtube.com/embed/xnYTVgUstxg'
  ],
  baldes: [
    'https://www.youtube.com/embed/G-0CSXvZ97E',
    'https://www.youtube.com/embed/-Gz9oR5sL5I',
    'https://www.youtube.com/embed/zQSGZFgYRoQ'
  ],
  planchas: [
    'https://www.youtube.com/embed/VpgQCzo-Now',
    'https://www.youtube.com/embed/fI-HF-SK_1Y',
    'https://www.youtube.com/embed/y6ZdujtyTxs'
  ],
  kegs: [
    'https://www.youtube.com/embed/KQix4mo9v8M',
    'https://www.youtube.com/embed/zaokYk6J4Dg',
    'https://www.youtube.com/embed/Na0S7rrOJPY'
  ],
  equipaje: [
    'https://www.youtube.com/embed/izSYmSxtVhE',
    'https://www.youtube.com/embed/7n30QqZXuss',
    'https://www.youtube.com/embed/lhYJOy1-1I8'
  ]
};

function cargarClusterVideos(productoId) {
  const contenedor = document.getElementById('cluster-videos');
  if (!contenedor) return;
  const videos = clusterVideos[productoId];
  if (!videos) return;
  contenedor.innerHTML = `
    <section class="cluster-videos">
      <div class="cluster-videos-grid">
        ${videos.map((url, i) => `<iframe width='360' height='215' src='${url}' title='Video ${i+1}' frameborder='0' allowfullscreen></iframe>`).join('')}
      </div>
    </section>
  `;
}
