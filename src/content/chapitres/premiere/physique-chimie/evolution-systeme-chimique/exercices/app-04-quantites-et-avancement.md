---
titre: Quantités de matière et avancement
type: application
notion: Avancement et tableau d’avancement
difficulte: Facile
ordre: 4

enonce: |
  On étudie la synthèse de l’ammoniac :

  $$
  \mathrm{N_2} + 3\,\mathrm{H_2} \to 2\,\mathrm{NH_3}
  $$

  À l’état initial, le système contient $4,0$ mol de diazote, $9,0$ mol de dihydrogène et pas d’ammoniac.

  1. Exprimer les quantités $n(\mathrm{N_2})$, $n(\mathrm{H_2})$ et $n(\mathrm{NH_3})$ en fonction de l’avancement $x$.
  2. Calculer la composition du système pour $x = 1,0$ mol, puis pour $x = 2,0$ mol.
  3. Montrer qu’un avancement de $3,5$ mol est impossible.
  4. Quelle est la quantité d’ammoniac formée quand il reste $3,0$ mol de diazote ?

indices:
  - |
    Pour un avancement $x$, un réactif de coefficient $a$ perd $a\,x$ moles et un produit de coefficient $c$ en gagne $c\,x$. Ici, le dihydrogène perd $3x$.
  - |
    Une quantité de matière ne peut pas être négative. Pour la question 4, commence par trouver $x$ à partir de $n(\mathrm{N_2})$.

correction: |
  > **1. Démarche.** On applique la règle de l’avancement à chaque espèce, en lisant son coefficient dans l’équation.

  $$
  n(\mathrm{N_2}) = 4,0 - x
  \qquad
  n(\mathrm{H_2}) = 9,0 - 3x
  \qquad
  n(\mathrm{NH_3}) = 2x
  $$

  > **2. Démarche.** On remplace $x$ par sa valeur dans chaque expression.

  Pour $x = 1,0$ mol : $n(\mathrm{N_2}) = 3,0$ mol, $n(\mathrm{H_2}) = 9,0 - 3,0 = 6,0$ mol, $n(\mathrm{NH_3}) = 2,0$ mol.

  Pour $x = 2,0$ mol : $n(\mathrm{N_2}) = 2,0$ mol, $n(\mathrm{H_2}) = 9,0 - 6,0 = 3,0$ mol, $n(\mathrm{NH_3}) = 4,0$ mol.

  > **3. Démarche.** On calcule les quantités de réactifs pour $x = 3,5$ mol et on regarde si l’une d’elles est négative.

  $$
  n(\mathrm{H_2}) = 9,0 - 3 \times 3,5 = 9,0 - 10,5 = -1,5\ \text{mol}.
  $$

  Une quantité de matière négative n’a pas de sens : il n’y a pas assez de dihydrogène pour atteindre cet avancement. La réaction s’arrête au plus tard quand $9,0 - 3x = 0$, soit pour $x = 3,0$ mol.

  > **4. Démarche.** La quantité de diazote donne l’avancement ; l’avancement donne ensuite la quantité d’ammoniac.

  $4,0 - x = 3,0$, donc $x = 1,0$ mol, et $n(\mathrm{NH_3}) = 2 \times 1,0 = 2,0$ mol.

  **À retenir.** Toutes les quantités dépendent d’un seul nombre, l’avancement. Connaître une seule quantité suffit pour trouver $x$, puis toutes les autres.
---
