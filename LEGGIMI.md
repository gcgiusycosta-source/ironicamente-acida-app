# Ironicamente Acida — Photo Studio (versione 1.1 corretta)

Applicazione personale per creare fotografie filtrate, caroselli e grafiche con frasi per Instagram e Facebook.

## Il pacchetto è volutamente PIATTO

Il file ZIP contiene soltanto:

- `index.html` — l'intera applicazione: grafica, logo originale, filtri, archivio storico da 240 frasi, esportazione PNG/ZIP, salvataggi locali.
- `LEGGIMI.md` — queste istruzioni.

**Non esistono sottocartelle né dipendenze da installare.** L'app funziona come sito statico. Non serve Node.js, database, server applicativo, API key o Plugin Creator per avviarla.

## Pubblicazione su GitHub Pages

1. Scarica ed estrai il pacchetto ZIP sul computer.
2. Apri o crea un repository GitHub (per esempio `ironicamente-acida-photo-studio`).
3. In GitHub scegli **Add file → Upload files**.
4. Carica direttamente `index.html` e `LEGGIMI.md` **nella radice del repository** (non caricare lo ZIP come unico file).
5. Conferma con **Commit changes**.
6. Apri **Settings → Pages**; in **Build and deployment** scegli **Deploy from a branch**.
7. Imposta **Branch: main** e **Folder: /(root)**, quindi salva.
8. GitHub ti fornirà il link HTTPS del sito pubblicato. Aprilo da Safari sull'iPhone.
9. Facoltativamente: **Condividi → Aggiungi alla schermata Home** per avere l'app a portata di mano.

Se il repository contiene già altri file, assicurati che il nuovo `index.html` sia nella radice del branch pubblicato.

## Uso rapido

### FOTO E CAROSELLI

- Aggiungi da 1 a 10 fotografie o slide vuote.
- Scegli 4:5 (1080×1350), 3:4 (1080×1440), 1:1 (1080×1080) oppure Story 9:16 (1080×1920).
- Scegli un look: **Acida Soft**, **Editorial Warm**, **Vintage Soft**. **Originale** disattiva i filtri.
- Regola intensità e inquadratura. Facoltativamente inserisci un hook forte, una seconda riga calligrafica e una firma discreta.
- Esporta la slide corrente in PNG. Con almeno due slide, **ZIP carosello** contiene le singole immagini ordinate.

### FRASI GRAFICHE

- Scrivi una frase o sceglila nell'archivio.
- Se lo desideri, scegli parole arancioni, un titolo piccolo, decorazioni e firma.
- Scegli un formato e salva il PNG. Il modello mantiene uno stile editoriale coerente con il brand.

### BANCA FRASI

- La **banca originale recuperata di 240 frasi** è incorporata nel file `index.html` in otto categorie.
- Le frasi già segnate come usate nel precedente archivio mantengono tale indicazione.
- Puoi filtrare, cercare, aggiungere nuove frasi, impostare preferiti e segnare le frasi come usate/non usate.
- Esporta regolarmente un **backup JSON** dalla sezione Banca frasi. Puoi importarlo anche in un altro browser o dispositivo.

## Privacy e limiti

- L'elaborazione delle immagini avviene nel browser, senza inviare le fotografie al server.
- I dati personali dell'archivio (frasi aggiunte, preferiti, stato d'uso) si salvano nel browser tramite `localStorage`: **non sono sincronizzati automaticamente** fra telefono e computer.
- Lo svuotamento dei dati del sito può cancellare questi dati locali; usa il backup JSON.
- Il logo ufficiale fornito è incorporato nell'app. Le font aggiuntive possono essere scaricate da Google Fonts durante l'uso con connessione Internet; in assenza di connessione sono disponibili font di sistema di riserva.
- Le foto caricate nella sessione non vengono conservate come progetti da riaprire: esporta le immagini prima di chiudere l'editor.
- Su iOS, se il download diretto non salva nell'app Foto, usa **Apri immagine** e premi a lungo sull'immagine per salvarla, oppure usa **Condividi**.
- Non contiene reel, montaggi video, invio automatico a social, account o strumenti commerciali.

## Collaudo eseguito

- Controllo sintassi JavaScript: superato.
- Controllo unicità degli identificativi HTML: superato.
- Archivio storico: 240/240 frasi presenti.
- Esportazione grafica quadrata: verificato PNG 1080×1080.
- Esportazione fotografica 4:5: verificato PNG 1080×1350.
- ZIP con 2 slide: formato verificato ed estrazione riuscita.
- Interfaccia mobile: nessun overflow orizzontale nei test con viewport 390×844.

Da verificare sul proprio iPhone: salvataggio attraverso il pannello Condividi di Safari e font calligrafico su dispositivo reale.

## Verifiche e correzioni — versione 1.1

- Controllo preventivo degli ingombri delle frasi: se il testo è troppo lungo, l'anteprima mostra un avviso e l'esportazione viene bloccata (anziché produrre testo tagliato).
- Limiti alle lunghezze degli input per evitare rallentamenti con testi incollati eccessivamente lunghi.
- Anteprima in risoluzione ridotta su schermi piccoli: l'esportazione mantiene sempre la risoluzione originale selezionata.
- Grana fotografica resa meno ripetitiva.
- Conferma prima di sostituire l'archivio mediante importazione di un backup.

Il controllo con browser desktop non costituisce un collaudo su Safari iOS. Prima di utilizzare i file su GitHub Pages, fare un backup JSON delle proprie frasi dal vecchio editor, se già utilizzato.
