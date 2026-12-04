---
titre: Un lancer vertical
type: application
notion: Conservation de l’énergie mécanique
difficulte: Moyen
ordre: 8

enonce: |
  Donnée : $g = 9,81$ N·kg⁻¹. On néglige l’action de l’air.

  Une balle de $200$ g est lancée verticalement vers le haut à $12$ m·s⁻¹, depuis une hauteur de $1,5$ m au-dessus du sol. On prend l’origine des altitudes au niveau du sol.

  1. Calculer l’énergie cinétique, l’énergie potentielle de pesanteur et l’énergie mécanique de la balle au moment du lancer.
  2. Pourquoi l’énergie mécanique se conserve-t-elle pendant le mouvement ?
  3. Au sommet de sa trajectoire, la vitesse de la balle est nulle. Calculer l’altitude maximale atteinte.
  4. Quelle est la vitesse de la balle quand elle repasse à $1,5$ m du sol, en redescendant ?
  5. Calculer la vitesse de la balle juste avant qu’elle touche le sol.
  6. Les résultats dépendent-ils de la masse de la balle ?

indices:
  - |
    $E_\mathrm{m} = \dfrac{1}{2}\,m\,v^2 + m\,g\,z$ garde la même valeur en tout point de la trajectoire.
  - |
    Au sommet, $E_\mathrm{m} = m\,g\,z_\text{max}$ ; au sol, $E_\mathrm{m} = \dfrac{1}{2}\,m\,v^2$.

correction: |
  > **1. Démarche.** On applique les définitions avec $m = 0,200$ kg, $v = 12$ m·s⁻¹ et $z = 1,5$ m.

  $$
  E_\mathrm{c} = \frac{1}{2} \times 0,200 \times 12^2 = 14,4\ \text{J}, \qquad E_\mathrm{pp} = 0,200 \times 9,81 \times 1,5 \approx 2,9\ \text{J}
  $$

  $E_\mathrm{m} = 14,4 + 2,9 = 17,3$ J.

  > **2. Démarche.** On regarde quelles forces travaillent.

  L’action de l’air étant négligée, la balle n’est soumise qu’à son poids, force conservative : l’énergie mécanique se conserve.

  > **3. Démarche.** Au sommet, l’énergie cinétique est nulle : toute l’énergie mécanique est potentielle.

  $$
  m\,g\,z_\text{max} = 17,3 \quad \Longrightarrow \quad z_\text{max} = \frac{17,3}{0,200 \times 9,81} \approx 8,8\ \text{m}
  $$

  > **4. Démarche.** À la même altitude, l’énergie potentielle est la même ; l’énergie mécanique se conservant, l’énergie cinétique aussi.

  La balle repasse à $1,5$ m avec la même vitesse qu’au lancer, $12$ m·s⁻¹, mais dirigée vers le bas.

  > **5. Démarche.** Au sol, $E_\mathrm{pp} = 0$ : toute l’énergie mécanique est cinétique.

  $$
  \frac{1}{2} \times 0,200 \times v^2 = 17,3 \quad \Longrightarrow \quad v = \sqrt{\frac{2 \times 17,3}{0,200}} \approx 13\ \text{m·s}^{-1}
  $$

  > **6. Démarche.** On écrit la conservation de l’énergie mécanique de façon littérale.

  $\dfrac{1}{2}\,m\,v_0^2 + m\,g\,z_0 = m\,g\,z_\text{max}$ : la masse se simplifie, donc **non**, les résultats n’en dépendent pas. Par exemple, $z_\text{max} = z_0 + \dfrac{v_0^2}{2\,g} = 1,5 + \dfrac{144}{19,62} \approx 8,8$ m.

  **À retenir.** Quand seul le poids travaille, $E_\mathrm{m} = E_\mathrm{c} + E_\mathrm{pp}$ se conserve : on écrit son égalité entre deux points pour trouver une vitesse ou une altitude. Une même altitude correspond alors à une même valeur de la vitesse.
---
