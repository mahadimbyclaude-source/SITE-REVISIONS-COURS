// Voix de l'animation : un seul fichier, enregistré par scripts/voix/enregistrer.mjs, calé sur la barre
// de temps (la seconde 42 du fichier est la seconde 42 de l'animation).
// Le fichier est chargé en entier avant la lecture : l'hébergement ne sait pas l'envoyer par morceaux,
// et Safari refuse alors de le lire directement.

/** Un dixième de seconde de silence : lu pendant le clic, il autorise la suite de la lecture sur iPhone. */
function silence() {
  const octets = new Uint8Array(44 + 800);
  const vue = new DataView(octets.buffer);
  const ecrire = (position: number, texte: string) => [...texte].forEach((c, i) => (octets[position + i] = c.charCodeAt(0)));
  ecrire(0, 'RIFF');
  vue.setUint32(4, 36 + 800, true);
  ecrire(8, 'WAVEfmt ');
  vue.setUint32(16, 16, true);
  vue.setUint16(20, 1, true);
  vue.setUint16(22, 1, true);
  vue.setUint32(24, 8000, true);
  vue.setUint32(28, 8000, true);
  vue.setUint16(32, 1, true);
  vue.setUint16(34, 8, true);
  ecrire(36, 'data');
  vue.setUint32(40, 800, true);
  octets.fill(128, 44);
  return URL.createObjectURL(new Blob([octets], { type: 'audio/wav' }));
}

export class Narrateur {
  private audio = new Audio();
  private chargement: Promise<void> | null = null;
  private pret = false;
  /** Numéro de la demande de lecture en cours ; 0 quand la voix est arrêtée. */
  private demande = 0;
  private demandes = 0;
  private calee = false;
  /** La voix n'a pas pu être lue : l'animation continue sans elle. */
  enPanne = false;

  constructor(private adresse: string) {
    this.audio.preload = 'auto';
  }

  charger() {
    this.chargement ??= fetch(this.adresse)
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
      .then((fichier) => {
        this.audio.src = URL.createObjectURL(fichier);
        this.pret = true;
      })
      .catch(() => {
        this.enPanne = true;
      });
    return this.chargement;
  }

  /** Lit à partir de l'instant donné (en secondes). À appeler pendant un clic la première fois. */
  async parler(instant: () => number) {
    const demande = (this.demande = ++this.demandes);
    this.calee = false;
    if (!this.pret) {
      if (!this.audio.src) {
        this.audio.src = silence();
        this.audio.play().catch(() => {});
      }
      await this.charger();
      // Entre-temps, la lecture a pu être arrêtée ou reprise ailleurs.
      if (demande !== this.demande || !this.pret) return;
    }
    const t = instant();
    this.audio.currentTime = t;
    try {
      await this.audio.play();
    } catch (e) {
      if ((e as DOMException).name !== 'AbortError') this.enPanne = true;
      return;
    }
    if (demande !== this.demande) return;
    // Certains navigateurs repartent de zéro tant que le fichier n'est pas ouvert.
    if (Math.abs(this.audio.currentTime - t) > 0.5) this.audio.currentTime = t;
    this.calee = true;
  }

  arreter() {
    this.demande = 0;
    this.calee = false;
    this.audio.pause();
  }

  /** Où en est la voix, en secondes ; null tant qu'elle n'a pas démarré. */
  get instant() {
    const a = this.audio;
    if (!this.calee) return null;
    if (a.ended) return a.duration;
    return a.paused || a.seeking || a.readyState < 3 ? null : a.currentTime;
  }
}
