const video = document.querySelector('#video');
const invito = document.querySelector('#invito');
const play = document.querySelector('#play');
const stato = document.querySelector('#stato');
const telefonoOrizzontale = matchMedia('(orientation: landscape) and (pointer: coarse)');
const sottotitoli = video.querySelector('track').track;

function mostraErrore() {
  invito.hidden = false;
  video.controls = false;
  stato.textContent = 'Il video non è partito. Tocca Play per riprovare.';
  stato.hidden = false;

  if (document.fullscreenElement === video) {
    void document.exitFullscreen().catch(() => {});
  } else if (video.webkitDisplayingFullscreen && typeof video.webkitExitFullscreen === 'function') {
    video.webkitExitFullscreen();
  }
}

play.addEventListener('click', () => {
  if (telefonoOrizzontale.matches) return;
  if (video.error) video.load();

  const fullscreenStandard = document.fullscreenEnabled && typeof video.requestFullscreen === 'function';
  const fullscreenIOS = !fullscreenStandard && typeof video.webkitEnterFullscreen === 'function';
  if (fullscreenIOS && video.readyState === HTMLMediaElement.HAVE_NOTHING) {
    // Su iPhone il player nativo può entrare a schermo intero anche se Safari ha rinviato il preload.
    video.playsInline = false;
  }

  invito.hidden = true;
  stato.hidden = true;
  video.controls = true;
  video.muted = false;
  sottotitoli.mode = 'showing';
  const riproduzione = video.play();

  if (fullscreenStandard) {
    void video.requestFullscreen().catch(() => {});
  } else if (fullscreenIOS && video.playsInline) {
    try {
      video.webkitEnterFullscreen();
    } catch {
      // I controlli nativi restano disponibili per aprire il video a schermo intero.
    }
  }
  void riproduzione.catch(mostraErrore);
});

video.addEventListener('error', mostraErrore);
