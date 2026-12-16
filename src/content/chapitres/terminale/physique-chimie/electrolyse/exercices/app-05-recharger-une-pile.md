---
titre: Peut-on recharger une pile Daniell ?
type: application
notion: Évolution forcée
difficulte: Moyen
ordre: 5

enonce: |
  Une pile Daniell a débité : $[\mathrm{Zn^{2+}}] = 0,15$ mol·L⁻¹ et $[\mathrm{Cu^{2+}}] = 0,05$ mol·L⁻¹. Pour la réaction $\mathrm{Zn + Cu^{2+} \rightleftarrows Zn^{2+} + Cu}$, $K \approx 10^{37}$.

  1. Calculer $Q_r$. Dans quel sens le système évolue-t-il spontanément ?
  2. On branche un générateur pour la « recharger ». Écrire la réaction forcée. Comment évolue $Q_r$ ?
  3. Indiquer, pour cette recharge, l’anode, la cathode, et à quelle borne du générateur relier chaque lame.
  4. Pourquoi une pile Daniell réelle se recharge-t-elle mal, contrairement à un accumulateur ?

indices:
  - |
    $Q_r = \dfrac{[\mathrm{Zn^{2+}}]}{[\mathrm{Cu^{2+}}]}$.
  - |
    Pendant la recharge, le zinc se redépose : $\mathrm{Zn^{2+} + 2\,e^- \longrightarrow Zn}$.

correction: |
  > **1. Démarche.** $Q_r = \dfrac{0,15}{0,05}$.

  $Q_r = 3 \ll K$ : évolution spontanée dans le sens direct (fonctionnement en pile).

  > **2. Démarche.** Sens inverse.

  $\mathrm{Zn^{2+} + Cu \longrightarrow Zn + Cu^{2+}}$ : $[\mathrm{Zn^{2+}}]$ diminue, $[\mathrm{Cu^{2+}}]$ augmente, $Q_r$ diminue et s’éloigne de $K$.

  > **3. Démarche.** Réduction des ions zinc, oxydation du cuivre.

  Lame de zinc : cathode, reliée au pôle $-$ du générateur. Lame de cuivre : anode, reliée au pôle $+$.

  > **4. Démarche.** Ce qui se passe réellement.

  Les ions cuivre(II) traversent peu à peu le pont salin, et le zinc se redépose mal (en concurrence avec la réduction de l’eau). Un accumulateur est conçu pour que les espèces formées restent sur les électrodes et que la transformation soit réversible.

  **À retenir.** Recharger, c’est forcer la transformation inverse : $Q_r$ s’éloigne de $K$, ce qui exige un apport d’énergie électrique.
---
