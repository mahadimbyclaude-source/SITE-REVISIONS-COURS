---
titre: La pression en profondeur
type: application
notion: Statique des fluides
difficulte: Facile
ordre: 9

enonce: |
  Données : $P_\text{atm} = 1,013 \times 10^{5}$ Pa ; $\rho_\text{eau} = 1,0 \times 10^{3}$ kg·m⁻³ ; $g = 9,81$ N·kg⁻¹.

  1. Écrire la loi fondamentale de la statique des fluides en précisant l’orientation de l’axe vertical.
  2. Calculer la pression dans un lac à $5,0$ m, $10$ m, $20$ m et $40$ m de profondeur.
  3. La pression est-elle proportionnelle à la profondeur ? Justifier.
  4. De combien la pression augmente-t-elle, environ, tous les $10$ m ?
  5. Deux plongeurs sont à $20$ m de profondeur, l’un au milieu du lac, l’autre près d’une falaise immergée. Subissent-ils la même pression ?

indices:
  - |
    Avec un axe $z$ vers le haut : $P_\mathrm{B} - P_\mathrm{A} = \rho\,g\,(z_\mathrm{A} - z_\mathrm{B})$. Si A est à la surface et B à la profondeur $h$ : $P_\mathrm{B} = P_\text{atm} + \rho\,g\,h$.
  - |
    Proportionnel signifie que la pression doublerait quand la profondeur double.

correction: |
  > **1. Démarche.** On énonce la loi en précisant le sens de l’axe.

  Avec un axe $z$ vertical orienté vers le haut : $P_\mathrm{B} - P_\mathrm{A} = \rho\,g\,(z_\mathrm{A} - z_\mathrm{B})$.

  > **2. Démarche.** On prend A à la surface ($P_\mathrm{A} = P_\text{atm}$) et B à la profondeur $h = z_\mathrm{A} - z_\mathrm{B}$.

  <div class="tableau-defilant">

  | Profondeur $h$ (m) | $5,0$ | $10$ | $20$ | $40$ |
  | --- | --- | --- | --- | --- |
  | $\rho\,g\,h$ ($10^{5}$ Pa) | $0,49$ | $0,98$ | $1,96$ | $3,92$ |
  | $P$ ($10^{5}$ Pa) | $1,50$ | $1,99$ | $2,98$ | $4,94$ |

  </div>

  Par exemple, à $20$ m : $P = 1,013 \times 10^{5} + 1,0 \times 10^{3} \times 9,81 \times 20 \approx 2,98 \times 10^{5}$ Pa.

  > **3. Démarche.** On regarde si la pression double quand la profondeur double.

  De $10$ à $20$ m, la profondeur double mais la pression passe de $1,99$ à $2,98 \times 10^{5}$ Pa : elle ne double pas. La pression est une **fonction affine** de la profondeur, pas une fonction linéaire, à cause du terme $P_\text{atm}$ (qui correspond à $h = 0$). C’est la différence $P - P_\text{atm}$ qui est proportionnelle à $h$.

  > **4. Démarche.** On calcule $\rho\,g\,h$ pour $h = 10$ m.

  $\rho\,g \times 10 \approx 0,98 \times 10^{5}$ Pa, soit environ $1$ bar tous les $10$ m.

  > **5. Démarche.** On applique la propriété : deux points d’un même liquide à la même altitude sont à la même pression.

  Oui : à la même profondeur, dans la même eau au repos, la pression est la même, quelle que soit la forme du fond ou la présence d’une falaise.

  **À retenir.** Dans un liquide, $P = P_\text{atm} + \rho\,g\,h$ : la pression augmente de façon affine avec la profondeur, d’environ $1$ bar tous les $10$ m dans l’eau, et ne dépend que de la profondeur.
---
