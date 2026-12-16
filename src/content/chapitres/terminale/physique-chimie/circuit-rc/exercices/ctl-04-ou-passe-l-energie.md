---
titre: Où passe l’énergie ?
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - circuit-rc
  - Calcul intégral (maths)
ordre: 4

enonce: |
  On charge un condensateur de capacité $C$, initialement déchargé, à travers une résistance $R$, avec un générateur de tension $E$. On note $\tau = R\,C$. On rappelle que $i(t) = \dfrac{E}{R}\,\mathrm{e}^{-\frac{t}{\tau}}$.

  **Partie A. Le bilan**

  1. Calculer la charge $Q$ qui a traversé le générateur pendant toute la charge. En déduire que le générateur a fourni l’énergie $\mathcal E_g = C\,E^2$.
  2. Quelle énergie est stockée dans le condensateur à la fin de la charge ?
  3. En déduire l’énergie dissipée dans la résistance. Commenter.

  **Partie B. Vérification par le calcul**

  4. La puissance dissipée par effet Joule est $R\,i^2$. Montrer que l’énergie dissipée vaut $\displaystyle \int_0^{+\infty} R\,i(t)^2\,\mathrm{d}t$ et la calculer.
  5. Cette énergie dépend-elle de $R$ ? Pourquoi cela peut-il paraître surprenant ?

  **Partie C. Charger en deux étapes**

  On charge d’abord le condensateur sous $\dfrac{E}{2}$ jusqu’à la fin, puis sous $E$.

  6. Montrer que chaque étape dissipe $\tfrac12\,C\left(\dfrac{E}{2}\right)^2$. En déduire l’énergie totale dissipée, et la comparer à celle d’une charge directe.
  7. Que se passerait-il en chargeant en $n$ étapes, puis avec une tension qui augmente très lentement ?

indices:
  - |
    $Q = C\,E$ et, à tension constante, $\mathcal E_g = E\,Q$.
  - |
    Pour une étape où la tension du générateur passe de $U_1$ à $U_2$, tout se passe comme une charge sous $U_2 - U_1$ (même équation pour $u_C - U_1$).

correction: |
  > **1. Démarche.** Charge finale.

  $Q = C\,E$ ; le générateur, de tension constante $E$, a fourni $\mathcal E_g = E\,Q = C\,E^2$.

  > **2. Démarche.** $\tfrac12\,C\,u^2$.

  $\tfrac12\,C\,E^2$.

  > **3. Démarche.** Conservation de l’énergie.

  $C\,E^2 - \tfrac12\,C\,E^2 = \tfrac12\,C\,E^2$ : exactement la moitié de l’énergie fournie est perdue en chaleur.

  > **4. Démarche.** $\displaystyle \int_0^{+\infty} \dfrac{E^2}{R}\,\mathrm{e}^{-\frac{2t}{\tau}}\,\mathrm{d}t$.

  Une primitive de $\mathrm{e}^{-\frac{2t}{\tau}}$ est $-\dfrac{\tau}{2}\,\mathrm{e}^{-\frac{2t}{\tau}}$, de limite nulle en $+\infty$ : l’intégrale vaut $\dfrac{E^2}{R} \times \dfrac{\tau}{2} = \dfrac{E^2\,R\,C}{2\,R} = \tfrac12\,C\,E^2$. On retrouve le résultat.

  > **5. Démarche.** $R$ s’est simplifié.

  Non. Une petite résistance donne un courant plus intense mais pendant moins longtemps : les deux effets se compensent exactement.

  > **6. Démarche.** Chaque étape est une charge sous $\dfrac{E}{2}$.

  Chaque étape dissipe $\tfrac12\,C\,\dfrac{E^2}{4}$ ; au total $\tfrac14\,C\,E^2$ : deux fois moins qu’une charge directe.

  > **7. Démarche.** Généralisation.

  En $n$ étapes, les pertes valent $n \times \tfrac12\,C\left(\dfrac{E}{n}\right)^2 = \dfrac{C\,E^2}{2n}$ : elles tendent vers $0$. Une charge très progressive est presque sans pertes.

  **À retenir.** Charger brutalement un condensateur dissipe la moitié de l’énergie fournie, quelle que soit la résistance ; une charge progressive limite les pertes.
---
