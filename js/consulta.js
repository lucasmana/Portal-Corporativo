const consultarVideos = () => {
  const data = localStorage.getItem('videosYouTube');
  if (!data) {
    console.warn("Nenhum vídeo armazenado. Execute 'carregarVideos()' no busca.js primeiro.");
    return null;
  }

  const {
    videoPrincipal1, videoPrincipal2, videoPrincipal3, videoPrincipal4,
    videoEvento1, videoEvento2, videoEvento3, videoEvento4
  } = JSON.parse(data);

  return {
    videoPrincipal1, videoPrincipal2, videoPrincipal3, videoPrincipal4,
    videoEvento1, videoEvento2, videoEvento3, videoEvento4
  };
};

export { consultarVideos };
