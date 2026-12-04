---
titre: La célérité des ultrasons
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - ondes-mecaniques
ordre: 2

enonce: |
  Un émetteur produit des ultrasons sinusoïdaux. Deux récepteurs R₁ et R₂, reliés à un oscilloscope, sont placés face à l’émetteur, sur une même droite.

  **Partie A — Mesure de la fréquence.** Sur l’écran, on compte $5$ périodes du signal reçu par R₁ sur une durée de $125$ µs.

  1. Calculer la période et la fréquence des ultrasons. Pourquoi parle-t-on d’ultrasons ?

  **Partie B — Mesure de la longueur d’onde.** Au départ, R₁ et R₂ sont côte à côte et leurs signaux sont en phase. On éloigne lentement R₂ de l’émetteur : les deux signaux se retrouvent en phase pour la dixième fois quand R₂ a été déplacé de $8,5$ cm.

  2. Que signifie « les deux signaux sont en phase » ? De quelle distance faut-il déplacer R₂ pour retrouver une première fois des signaux en phase ?
  3. En déduire la longueur d’onde. Pourquoi compte-t-on dix coïncidences plutôt qu’une seule ?
  4. Calculer la célérité des ultrasons dans l’air.
  5. La distance de $8,5$ cm est mesurée à $1$ mm près. Estimer l’incertitude sur la célérité.

  **Partie C — Une autre méthode.** L’émetteur envoie maintenant de brèves salves d’ultrasons. On écarte R₂ de $50,0$ cm par rapport à R₁ et on mesure un retard de $1,47$ ms entre les deux signaux.

  6. Calculer la célérité des ultrasons par cette méthode et comparer avec la partie B.

indices:
  - |
    Deux points qui vibrent en phase sont distants d’un nombre entier de longueurs d’onde.
  - |
    $\lambda = v\,T$, donc $v = \lambda\,f$.
  - |
    Une erreur de $1$ mm sur dix longueurs d’onde fait une erreur de $0,1$ mm sur une seule.

correction: |
  > **Démarche générale.** On mesure séparément la période (dans le temps, à l’oscilloscope) et la longueur d’onde (dans l’espace, en déplaçant un récepteur), puis on en déduit la célérité par $v = \dfrac{\lambda}{T}$ ; on la compare à une mesure directe par un retard.

  > **1. Démarche.** On divise la durée par le nombre de périodes, puis $f = \dfrac{1}{T}$.

  $$
  T = \frac{125}{5} = 25\ \mu\text{s} = 2,5 \times 10^{-5}\ \text{s}, \qquad f = \frac{1}{2,5 \times 10^{-5}} = 4,0 \times 10^{4}\ \text{Hz}
  $$

  $40$ kHz dépasse $20$ kHz, limite supérieure de l’audition humaine : ce sont des ultrasons.

  > **2. Démarche.** On relie « en phase » à la longueur d’onde.

  Deux signaux en phase atteignent leurs maximums aux mêmes instants. Les récepteurs sont alors distants d’un nombre entier de longueurs d’onde : il faut déplacer R₂ d’une longueur d’onde $\lambda$ pour retrouver une première fois des signaux en phase.

  > **3. Démarche.** Dix coïncidences correspondent à un déplacement de $10\,\lambda$.

  $$
  \lambda = \frac{8,5}{10} = 0,85\ \text{cm} = 8,5 \times 10^{-3}\ \text{m}
  $$

  Mesurer dix longueurs d’onde divise par dix l’erreur commise sur chacune.

  > **4. Démarche.** $v = \lambda\,f$.

  $$
  v = 8,5 \times 10^{-3} \times 4,0 \times 10^{4} = 340\ \text{m·s}^{-1}
  $$

  > **5. Démarche.** L’erreur de $1$ mm sur $10\,\lambda$ donne $0,1$ mm sur $\lambda$, soit une erreur relative de $\dfrac{0,1}{8,5} \approx 1,2$ %.

  L’incertitude sur la célérité vaut environ $1,2$ % de $340$ m·s⁻¹, soit $4$ m·s⁻¹ : $v = (340 \pm 4)$ m·s⁻¹.

  > **6. Démarche.** $v = \dfrac{d}{\tau}$.

  $$
  v = \frac{0,500}{1,47 \times 10^{-3}} \approx 340\ \text{m·s}^{-1}
  $$

  Les deux méthodes donnent la même valeur, aux incertitudes près.

  **À retenir.** Pour une onde sinusoïdale, on mesure $T$ à l’oscilloscope et $\lambda$ en déplaçant un récepteur jusqu’à retrouver des signaux en phase ; $v = \dfrac{\lambda}{T} = \lambda\,f$. Mesurer plusieurs périodes ou plusieurs longueurs d’onde améliore la précision.
---
