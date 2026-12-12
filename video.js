const invito = document.querySelector('#invito');
const pulsante = document.querySelector('#guarda');
const stato = document.querySelector('#stato');
const filmato = document.querySelector('#filmato');
let pronto = false;

function mostraInvito(messaggio, etichetta = 'Guarda il video') {
  filmato.hidden = true;
  invito.hidden = false;
  stato.textContent = messaggio;
  pulsante.textContent = etichetta;
  pulsante.disabled = false;
}

async function scarica(percorso) {
  const risposta = await fetch(percorso, { cache: 'no-cache' });
  if (!risposta.ok) throw new Error('Download non riuscito');
  return risposta;
}

async function preparaVideo() {
  const frammento = location.hash.slice(1);
  if (!/^[\w-]{43}$/.test(frammento)) {
    stato.textContent = 'Apri il link completo del codice QR.';
    pulsante.hidden = true;
    return;
  }

  pulsante.disabled = true;
  pulsante.textContent = 'Guarda il video';
  stato.textContent = 'Preparazione del video…';

  try {
    const chiave = Uint8Array.from(atob(frammento.replaceAll('-', '+').replaceAll('_', '/')), carattere => carattere.charCodeAt(0));
    const chiaveAes = await crypto.subtle.importKey('raw', chiave, 'AES-GCM', false, ['decrypt']);
    const { parti } = await (await scarica('filmato.json')).json();
    const blocchi = await Promise.all(parti.map(async parte => (await scarica(parte)).arrayBuffer()));
    const cifrato = new Uint8Array(await new Blob(blocchi).arrayBuffer());
    const mp4 = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: cifrato.subarray(0, 12) }, chiaveAes, cifrato.subarray(12));
    filmato.src = URL.createObjectURL(new Blob([mp4], { type: 'video/mp4' }));
    pronto = true;
    stato.textContent = '';
    pulsante.disabled = false;
  } catch {
    mostraInvito('Il video non si è caricato. Controlla la connessione e riprova.', 'Riprova');
  }
}

pulsante.addEventListener('click', () => {
  if (!pronto) {
    void preparaVideo();
    return;
  }

  filmato.hidden = false;
  invito.hidden = true;
  filmato.muted = false;

  // Su iPhone il player nativo entra a schermo intero all'avvio senza playsinline.
  const riproduzione = filmato.play();
  if (document.fullscreenEnabled && filmato.requestFullscreen) {
    void filmato.requestFullscreen().catch(() => {});
  }
  void riproduzione.catch(() => {
    if (document.fullscreenElement === filmato) void document.exitFullscreen().catch(() => {});
    mostraInvito('Tocca di nuovo per avviare il video.');
  });
});

void preparaVideo();
