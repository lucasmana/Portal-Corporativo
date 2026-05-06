const apiKey = 'AIzaSyAGf3JynZg6jQWLVDTNLrQ2hiOMnqvdvGQ';
const canalPrincipal = 'UCubxEhRi56_V4_eTzzcFwkA';
const canalEventos = 'UCaOQuzLebkLp0FgGYh6tyKA';
const maxResults = 30;

async function buscarVideos(canalId, limite) {
  const url = `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${canalId}&part=snippet,id&order=date&maxResults=${maxResults}`;

  const res = await fetch(url);
  if (!res.ok) {
    console.error("Erro na API:", res.status);
    return [];
  }

  const data = await res.json();
  if (!data.items) return [];

  const videos = [];

  for (let item of data.items) {
    if (item.id.kind === 'youtube#video' && item.id.videoId) {
      videos.push({
        id: item.id.videoId,
        title: item.snippet.title
      });
    }
    if (videos.length >= limite) break;
  }

  return videos;
}

const carregarVideos = async () => {
  const agora = Date.now();
  const ultimoCarregamento = Number(localStorage.getItem('timestampVideos'));
  const UM_DIA = 24 * 60 * 60 * 1000;

  if (ultimoCarregamento && agora - ultimoCarregamento < UM_DIA) {
    console.log("Vídeos já carregados nas últimas 24h.");
    return;
  }

  const [videosPrincipais, videosEventos] = await Promise.all([
    buscarVideos(canalPrincipal, 4),
    buscarVideos(canalEventos, 4)
  ]);

  const data = {
    videoPrincipal1: videosPrincipais[0] || null,
    videoPrincipal2: videosPrincipais[1] || null,
    videoPrincipal3: videosPrincipais[2] || null,
    videoPrincipal4: videosPrincipais[3] || null,
    videoEvento1: videosEventos[0] || null,
    videoEvento2: videosEventos[1] || null,
    videoEvento3: videosEventos[2] || null,
    videoEvento4: videosEventos[3] || null,
  };

  localStorage.setItem('videosYouTube', JSON.stringify(data));
  localStorage.setItem('timestampVideos', agora);

  console.log("Vídeos atualizados e armazenados.");
};

export { carregarVideos };










// const apiKey = 'AIzaSyCmvYwfGO1DoKwUpRMPSbBtgTHNI6BNGOM';
// const canalPrincipal = 'UCubxEhRi56_V4_eTzzcFwkA';
// const canalEventos = 'UCaOQuzLebkLp0FgGYh6tyKA';
// const maxResults = 30;

// async function buscarVideos(canalId, limite) {
//   const url = `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${canalId}&part=snippet,id&order=date&maxResults=${maxResults}`;
//   const res = await fetch(url);
//   const data = await res.json();

//   const videos = [];

//   for (let item of data.items) {
//     if (item.id.kind === 'youtube#video' && item.id.videoId) {
//       videos.push({
//         id: item.id.videoId,
//         title: item.snippet.title
//       });
//     }
//     if (videos.length >= limite) break;
//   }

//   return videos;
// }

// const carregarVideos = async () => {
//   const agora = Date.now();
//   const ultimoCarregamento = localStorage.getItem('timestampVideos');
//   const UM_DIA = 24 * 60 * 60 * 1000;

//   // Se os vídeos já foram carregados nas últimas 24h, não carrega de novo
//   if (ultimoCarregamento && agora - ultimoCarregamento < UM_DIA) {
//     console.log("Vídeos já carregados nas últimas 24h.");
//     return;
//   }

//   const [videosPrincipais, videosEventos] = await Promise.all([
//     buscarVideos(canalPrincipal, 4),
//     buscarVideos(canalEventos, 4)
//   ]);

//   const data = {
//     videoPrincipal1: videosPrincipais[0],
//     videoPrincipal2: videosPrincipais[1],
//     videoPrincipal3: videosPrincipais[2],
//     videoPrincipal4: videosPrincipais[3],
//     videoEvento1: videosEventos[0],
//     videoEvento2: videosEventos[1],
//     videoEvento3: videosEventos[2],
//     videoEvento4: videosEventos[3],
//   };

//   localStorage.setItem('videosYouTube', JSON.stringify(data));
//   localStorage.setItem('timestampVideos', agora);

//   console.log("Vídeos atualizados e armazenados.");
// };

// export { carregarVideos };
