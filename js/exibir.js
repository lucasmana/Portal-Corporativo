import { carregarVideos } from './busca.js';
import { consultarVideos } from './consulta.js';

async function iniciar() {
  await carregarVideos();
  const videos = consultarVideos();

  const divOficial = document.getElementById("brasil3");
  const divEventos = document.getElementById("eventos");

  if (!videos) {
    divOficial.innerText = "Nenhum vídeo encontrado.";
    return;
  }

  // 4 vídeos do canal principal
  for (let i = 1; i <= 4; i++) {
    const video = videos[`videoPrincipal${i}`];
    const iframe = document.createElement("iframe");

    iframe.src = `https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1&autohide=1&cc_load_policy=1&cc_lang_pref=pt&hl=pt-BR`;

    iframe.width = "100%";
    iframe.height = "225";
    iframe.id = `brasil3${i}`;
    iframe.allowFullscreen = true;
    iframe.style.maxWidth = "400px";
    iframe.style.margin = "10px";
    iframe.style.borderRadius = "12px";
    iframe.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
    divOficial.appendChild(iframe);
  }

  // 4 vídeos do canal de eventos
  for (let i = 1; i <= 4; i++) {
    const video = videos[`videoEvento${i}`];
    const iframe = document.createElement("iframe");

iframe.src = `https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1&autohide=1&cc_load_policy=1&cc_lang_pref=pt&hl=pt-BR`;

    iframe.width = "100%";
    iframe.height = "225";
    iframe.id = `eventos${i}`;
    iframe.allowFullscreen = true;
    iframe.style.maxWidth = "400px";
    iframe.style.margin = "10px";
    iframe.style.borderRadius = "12px";
    iframe.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
    divEventos.appendChild(iframe);
  }
}

iniciar();

