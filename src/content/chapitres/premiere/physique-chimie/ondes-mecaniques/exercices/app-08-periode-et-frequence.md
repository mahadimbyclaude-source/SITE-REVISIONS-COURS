---
titre: Période et fréquence
type: application
notion: Onde périodique
difficulte: Facile
ordre: 8

enonce: |
  Un microphone enregistre le son émis par une flûte. L’écran de l’oscilloscope montre un signal sinusoïdal : on compte exactement $4$ motifs sur une durée de $10$ ms.

  1. Calculer la période $T$ du signal, puis sa fréquence $f$.
  2. L’oreille humaine perçoit les sons de fréquence comprise entre $20$ Hz et $20$ kHz. Calculer les périodes correspondantes. Le son de la flûte est-il audible ?
  3. Un sifflet pour chien émet un son de période $40$ µs. Calculer sa fréquence. Pourquoi le maître n’entend-il pas ce sifflet ?
  4. Pourquoi compte-t-on plusieurs motifs plutôt qu’un seul pour mesurer une période ?

indices:
  - |
    La période est la durée d’un motif ; $f = \dfrac{1}{T}$, avec $T$ en secondes.
  - |
    $1$ ms $= 10^{-3}$ s et $1$ µs $= 10^{-6}$ s.

correction: |
  > **1. Démarche.** On divise la durée totale par le nombre de motifs, puis on prend l’inverse.

  $$
  T = \frac{10}{4} = 2,5\ \text{ms} = 2,5 \times 10^{-3}\ \text{s}, \qquad f = \frac{1}{2,5 \times 10^{-3}} = 400\ \text{Hz}
  $$

  > **2. Démarche.** $T = \dfrac{1}{f}$ pour les deux limites.

  - $f = 20$ Hz : $T = \dfrac{1}{20} = 0,050$ s $= 50$ ms ;
  - $f = 20$ kHz : $T = \dfrac{1}{2,0 \times 10^{4}} = 5,0 \times 10^{-5}$ s $= 50$ µs.

  Le son de la flûte ($400$ Hz) est compris entre $20$ Hz et $20$ kHz : il est audible.

  > **3. Démarche.** $f = \dfrac{1}{T}$ avec $T = 40 \times 10^{-6}$ s.

  $$
  f = \frac{1}{40 \times 10^{-6}} = 2,5 \times 10^{4}\ \text{Hz} = 25\ \text{kHz}
  $$

  Cette fréquence dépasse $20$ kHz : ce sont des **ultrasons**, inaudibles pour l’humain, mais perçus par le chien.

  > **4. Démarche.** On pense à la précision de la lecture.

  L’erreur de lecture sur l’écran est à peu près la même quelle que soit la durée mesurée. En mesurant la durée de plusieurs motifs, on divise cette erreur par le nombre de motifs : la période est obtenue plus précisément.

  **À retenir.** La période se lit sur un graphique en fonction du temps (durée d’un motif) et $f = \dfrac{1}{T}$. Les sons audibles ont une fréquence entre $20$ Hz et $20$ kHz ; au-delà, ce sont des ultrasons.
---
