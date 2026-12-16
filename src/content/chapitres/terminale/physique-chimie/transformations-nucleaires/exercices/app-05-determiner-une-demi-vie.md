---
titre: Déterminer une demi-vie
type: application
notion: Activité
difficulte: Moyen
ordre: 5

enonce: |
  On mesure l’activité d’un échantillon de phosphore 32, utilisé comme traceur en biologie :

  | $t$ (jours) | $0$ | $5$ | $10$ | $15$ | $20$ | $30$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $A$ ($10^{6}$ Bq) | $5,00$ | $3,92$ | $3,08$ | $2,42$ | $1,90$ | $1,17$ |

  1. Calculer $\ln A$ ($A$ en Bq) pour chaque date.
  2. Montrer que $\ln A$ est une fonction affine du temps et déterminer sa pente.
  3. En déduire la constante radioactive et la demi-vie du phosphore 32.
  4. Vérifier ce résultat directement dans le tableau.

indices:
  - |
    $\ln A = \ln A_0 - \lambda\,t$.
  - |
    À $t_{\frac{1}{2}}$, l’activité vaut $2,50 \times 10^{6}$ Bq.

correction: |
  > **1. Démarche.** On calcule.

  $15,42$ ; $15,18$ ; $14,94$ ; $14,70$ ; $14,46$ ; $13,97$.

  > **2. Démarche.** Écarts réguliers.

  $\ln A$ diminue de $0,24$ tous les $5$ jours : c’est une fonction affine, de pente $-0,048$ jour⁻¹.

  > **3. Démarche.** $\lambda = 0,048$ jour⁻¹ et $t_{\frac{1}{2}} = \dfrac{\ln 2}{\lambda}$.

  $t_{\frac{1}{2}} \approx \dfrac{0,693}{0,048} \approx 14$ jours.

  > **4. Démarche.** On cherche $A = 2,50 \times 10^{6}$ Bq.

  Cette valeur est atteinte entre $10$ et $15$ jours, près de $15$ : cohérent avec $14$ jours.

  **À retenir.** Le tracé de $\ln A$ en fonction du temps donne une droite de pente $-\lambda$ : c’est la méthode la plus précise pour déterminer une demi-vie.
---
