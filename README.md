# Video regalo

Mini web-app statica in HTML, CSS e JavaScript. Metti `index.html`, `style.css`, `script.js` e `video.mp4` nella stessa cartella. `video.mp4` contiene il filmato di prova e può essere sostituito mantenendo il nome del file.

Usa un MP4 con video H.264, audio AAC e indice all’inizio del file (Fast Start). Il lettore riproduce il filmato mentre lo scarica. Per preparare un MP4 già compatibile con FFmpeg, senza ricodificarlo:

```sh
ffmpeg -i originale.mp4 -map 0:v:0 -map 0:a:0 -c copy -movflags +faststart video.mp4
```

## GitHub Pages

1. Carica i quattro file nella radice di un repository pubblico. Il caricamento da browser di GitHub accetta file fino a 25 MiB. Per file più grandi usa Git, fino a 100 MiB per file.
2. Nel repository apri **Settings → Pages**, scegli **Deploy from a branch**, poi **main → / (root)** e salva.
3. Usa nel QR l’indirizzo HTTPS mostrato in **Settings → Pages**. Per sostituire il filmato aggiorna `video.mp4` nello stesso repository.

[Guida GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) · [Limiti dei file GitHub](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github)

## Netlify Drop

1. Trascina su [Netlify Drop](https://app.netlify.com/drop) la cartella che contiene `index.html` al primo livello.
2. Usa nel QR l’indirizzo HTTPS assegnato al sito. Per sostituire il filmato carica la cartella aggiornata nella scheda **Deploys** dello stesso sito.

Netlify segnala che file singoli oltre 10 MB possono bloccare il caricamento via browser. Per il filmato di prova da 16 MB puoi usare GitHub Pages o fare il deploy tramite Netlify CLI. [Guida Netlify](https://docs.netlify.com/manage/projects/add-new-project/)

## Riproduzione e visibilità

In verticale la pagina invita a ruotare il telefono. In orizzontale il pulsante Play avvia il filmato con audio e richiede lo schermo intero. I controlli nativi restano disponibili durante la riproduzione.

Con un deploy pubblico, chi conosce l’indirizzo di `video.mp4` può riprodurlo o scaricarlo anche senza il QR. La visibilità del repository e quella del sito GitHub Pages si configurano separatamente. [Accesso ai siti GitHub Pages](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites)
