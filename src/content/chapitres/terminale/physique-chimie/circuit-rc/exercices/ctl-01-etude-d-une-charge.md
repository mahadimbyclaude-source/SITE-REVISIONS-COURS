---
titre: Étude expérimentale d’une charge
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - circuit-rc
  - Fonction logarithme (maths)
ordre: 1

enonce: |
  On charge un condensateur de capacité $C$ inconnue à travers une résistance $R = 1,0$ kΩ, sous une tension $E = 6,0$ V. Un système d’acquisition donne :

  | $t$ (s) | $0$ | $0,2$ | $0,4$ | $0,6$ | $0,8$ | $1,0$ | $1,5$ | $2,0$ | $2,5$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $u_C$ (V) | $0$ | $2,08$ | $3,44$ | $4,33$ | $4,91$ | $5,29$ | $5,75$ | $5,91$ | $5,97$ |

  **Partie A. Première estimation**

  1. Calculer $0,63\,E$. Entre quelles dates $u_C$ prend-elle cette valeur ? Estimer $\tau$ par interpolation linéaire.
  2. En déduire une estimation de $C$.
  3. La charge est-elle terminée à $t = 2,5$ s ? Justifier.

  **Partie B. Une méthode plus précise**

  4. À partir de $u_C(t) = E\left(1 - \mathrm{e}^{-\frac{t}{\tau}}\right)$, montrer que $\ln\left(1 - \dfrac{u_C}{E}\right) = -\dfrac{t}{\tau}$.
  5. Calculer $\ln\left(1 - \dfrac{u_C}{E}\right)$ pour $t = 0,4$ s, $0,8$ s et $1,0$ s. Ces valeurs confirment-elles le modèle ?
  6. En déduire une valeur précise de $\tau$, puis de $C$.

indices:
  - |
    $1 - \dfrac{u_C}{E} = \mathrm{e}^{-\frac{t}{\tau}}$.
  - |
    Si le modèle est correct, $-\dfrac{t}{\ln\left(1 - \frac{u_C}{E}\right)}$ est constant.

correction: |
  > **1. Démarche.** $0,63 \times 6,0 = 3,78$ V.

  Entre $0,4$ s ($3,44$ V) et $0,6$ s ($4,33$ V). Interpolation : $\tau \approx 0,4 + 0,2 \times \dfrac{3,78 - 3,44}{4,33 - 3,44} \approx 0,48$ s.

  > **2. Démarche.** $C = \dfrac{\tau}{R}$.

  $C \approx \dfrac{0,48}{1\,000} \approx 4,8 \times 10^{-4}$ F, soit environ $480$ µF.

  > **3. Démarche.** $5\tau \approx 2,4$ s.

  Oui : à $2,5$ s, $u_C = 5,97$ V, soit plus de $99$ % de $E$.

  > **4. Démarche.** On isole l’exponentielle.

  $1 - \dfrac{u_C}{E} = \mathrm{e}^{-\frac{t}{\tau}}$ ; en prenant le logarithme, $\ln\left(1 - \dfrac{u_C}{E}\right) = -\dfrac{t}{\tau}$.

  > **5. Démarche.** On calcule.

  $-0,852$ ; $-1,706$ ; $-2,134$. Le rapport $\dfrac{t}{-\ln(\ldots)}$ vaut $0,470$ ; $0,469$ ; $0,469$ : il est constant, le modèle est validé.

  > **6. Démarche.** Moyenne.

  $\tau \approx 0,47$ s, donc $C \approx 470$ µF (valeur normalisée).

  **À retenir.** Passer au logarithme transforme une exponentielle en une fonction linéaire : c’est la méthode la plus précise pour déterminer $\tau$.
---
