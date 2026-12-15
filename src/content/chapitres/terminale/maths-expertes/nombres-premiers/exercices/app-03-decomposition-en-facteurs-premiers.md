---
titre: Décomposer en produit de facteurs premiers
type: application
notion: Décomposition en facteurs premiers
difficulte: Facile
ordre: 3

enonce: |
  1. Décomposer en produit de facteurs premiers les entiers $540$, $1386$ et $4725$.
  2. En déduire $\operatorname{PGCD}(1386\,;\,4725)$, puis écrire la fraction $\dfrac{1386}{4725}$ sous forme irréductible.
  3. Les entiers $1386$ et $4725$ sont-ils des carrés parfaits ?

indices:
  - |
    Divise d’abord par $2$ autant que possible, puis par $3$, $5$, $7$, $11$… Le critère de divisibilité par $3$ (somme des chiffres) aide beaucoup.
  - |
    Le PGCD est le produit des facteurs premiers communs, avec le plus petit exposant. Un carré parfait a tous ses exposants pairs.

correction: |
  > **1. Démarche.** Divisions successives par les plus petits nombres premiers possibles.

  - $540 = 2 \times 270 = 2^2 \times 135 = 2^2 \times 3 \times 45 = 2^2 \times 3^3 \times 5$.
  - $1386 = 2 \times 693 = 2 \times 3 \times 231 = 2 \times 3^2 \times 77 = 2 \times 3^2 \times 7 \times 11$.
  - $4725 = 3 \times 1575 = 3^2 \times 525 = 3^3 \times 175 = 3^3 \times 5^2 \times 7$.

  > **2. Démarche.** On garde les facteurs premiers communs avec le plus petit exposant, puis on simplifie par le PGCD.

  Les facteurs premiers communs à $1386$ et $4725$ sont $3$ (exposants $2$ et $3$) et $7$ (exposants $1$ et $1$). Donc $\operatorname{PGCD}(1386\,;\,4725) = 3^2 \times 7 = 63$.

  $1386 = 63 \times 22$ et $4725 = 63 \times 75$, donc

  $$
  \frac{1386}{4725} = \frac{22}{75}.
  $$

  Cette fraction est irréductible, puisqu’on a divisé par le PGCD ($22 = 2 \times 11$ et $75 = 3 \times 5^2$ n’ont aucun facteur premier commun).

  > **3. Démarche.** Un entier est un carré parfait si et seulement si tous ses exposants sont pairs.

  Dans $1386 = 2 \times 3^2 \times 7 \times 11$, l’exposant de $2$ vaut $1$ : ce n’est pas un carré. Dans $4725 = 3^3 \times 5^2 \times 7$, l’exposant de $3$ vaut $3$ : ce n’est pas un carré non plus.

  Conclusion : $540 = 2^2 \times 3^3 \times 5$, $1386 = 2 \times 3^2 \times 7 \times 11$, $4725 = 3^3 \times 5^2 \times 7$ ; leur PGCD vaut $63$, $\dfrac{1386}{4725} = \dfrac{22}{75}$, et aucun des deux n’est un carré parfait.

  **À retenir.** La décomposition en facteurs premiers donne d’un coup le PGCD, la forme irréductible d’une fraction et le caractère « carré parfait » d’un entier.
---
