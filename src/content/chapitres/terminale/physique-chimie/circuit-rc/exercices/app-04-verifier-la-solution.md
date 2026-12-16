---
titre: Vérifier la solution
type: application
notion: Circuit RC
difficulte: Moyen
ordre: 4

enonce: |
  On admet que la tension aux bornes du condensateur vérifie $\tau\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t} + u_C = E$, avec $\tau = R\,C$ et $u_C(0) = 0$.

  1. Vérifier que $u_C(t) = E\left(1 - \mathrm{e}^{-\frac{t}{\tau}}\right)$ est solution et respecte la condition initiale.
  2. Pourquoi la condition initiale est-elle $u_C(0) = 0$, même juste après la fermeture de K ?
  3. Calculer $\dfrac{\mathrm{d}u_C}{\mathrm{d}t}(0)$. En déduire l’équation de la tangente à l’origine et montrer qu’elle coupe la droite $u = E$ à $t = \tau$.

indices:
  - |
    $\dfrac{\mathrm{d}u_C}{\mathrm{d}t} = \dfrac{E}{\tau}\,\mathrm{e}^{-\frac{t}{\tau}}$.
  - |
    La tension aux bornes d’un condensateur est continue.

correction: |
  > **1. Démarche.** On dérive et on remplace.

  $\tau \times \dfrac{E}{\tau}\,\mathrm{e}^{-\frac{t}{\tau}} + E - E\,\mathrm{e}^{-\frac{t}{\tau}} = E$ : l’équation est vérifiée. Et $u_C(0) = E\,(1 - 1) = 0$.

  > **2. Démarche.** Continuité.

  Le condensateur était déchargé ; sa tension ne peut pas varier brutalement, donc elle vaut encore $0$ juste après la fermeture.

  > **3. Démarche.** $\dfrac{\mathrm{d}u_C}{\mathrm{d}t}(0) = \dfrac{E}{\tau}$.

  Tangente : $u = \dfrac{E}{\tau}\,t$. Elle vaut $E$ pour $t = \tau$.

  **À retenir.** La tangente à l’origine de la courbe de charge coupe l’asymptote à $t = \tau$ : c’est une méthode graphique pour mesurer $\tau$.
---
