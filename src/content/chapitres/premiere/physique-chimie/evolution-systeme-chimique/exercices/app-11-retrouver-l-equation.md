---
titre: Retrouver l’équation à partir des quantités
type: application
notion: Avancement et tableau d’avancement
difficulte: Moyen
ordre: 11

enonce: |
  On brûle de la poudre d’aluminium $\mathrm{Al}$ dans du dioxygène $\mathrm{O_2}$ ; il se forme de l’oxyde d’aluminium $\mathrm{Al_2O_3}$. Un logiciel de simulation donne les quantités de matière pour plusieurs valeurs de l’avancement :

  <div class="tableau-defilant">

  | $x$ (mol) | $0$ | $0,05$ | $0,10$ | $0,15$ |
  | --- | --- | --- | --- | --- |
  | $n(\mathrm{Al})$ (mol) | $0,80$ | $0,60$ | $0,40$ | $0,20$ |
  | $n(\mathrm{O_2})$ (mol) | $0,90$ | $0,75$ | $0,60$ | $0,45$ |
  | $n(\mathrm{Al_2O_3})$ (mol) | $0$ | $0,10$ | $0,20$ | $0,30$ |

  </div>

  1. Identifier les réactifs et le produit.
  2. Déduire du tableau les coefficients stœchiométriques de chaque espèce.
  3. Écrire l’équation de la réaction et vérifier qu’elle est ajustée.
  4. Déterminer l’avancement maximal, le réactif limitant et la composition de l’état final.

indices:
  - |
    Quand l’avancement augmente de $0,05$ mol, l’aluminium perd $0,20$ mol : il perd donc $a \times 0,05$ mol avec $a = 4$. Fais de même pour les autres espèces.
  - |
    Pour l’état final, cherche la valeur de $x$ qui annule $n(\mathrm{Al}) = 0,80 - 4x$, puis celle qui annule $n(\mathrm{O_2})$.

correction: |
  > **1. Démarche.** Un réactif voit sa quantité diminuer, un produit voit la sienne augmenter.

  L’aluminium et le dioxygène sont les réactifs ; l’oxyde d’aluminium est le produit.

  > **2. Démarche.** Pour un avancement $x$, une espèce de coefficient $a$ varie de $a\,x$. On divise donc la variation de quantité par la variation d’avancement.

  Entre $x = 0$ et $x = 0,05$ mol :

  - aluminium : $0,80 - 0,60 = 0,20$ mol, et $\dfrac{0,20}{0,05} = 4$ ;
  - dioxygène : $0,90 - 0,75 = 0,15$ mol, et $\dfrac{0,15}{0,05} = 3$ ;
  - oxyde d’aluminium : $0,10 - 0 = 0,10$ mol, et $\dfrac{0,10}{0,05} = 2$.

  Les autres colonnes donnent les mêmes rapports.

  > **3. Démarche.** On place les coefficients trouvés, puis on compte les atomes.

  $$
  4\,\mathrm{Al} + 3\,\mathrm{O_2} \to 2\,\mathrm{Al_2O_3}
  $$

  Vérification : $4$ Al et $6$ O de chaque côté.

  > **4. Démarche.** On écrit les quantités en fonction de $x$ et on cherche la plus petite valeur qui annule une quantité de réactif.

  $n(\mathrm{Al}) = 0,80 - 4x$ s’annule pour $x = 0,20$ mol ; $n(\mathrm{O_2}) = 0,90 - 3x$ s’annule pour $x = 0,30$ mol. Donc $x_{\max} = 0,20$ mol et l’aluminium est limitant.

  État final : $0$ mol d’aluminium, $0,90 - 0,60 = 0,30$ mol de dioxygène, $2 \times 0,20 = 0,40$ mol d’oxyde d’aluminium.

  **À retenir.** Les coefficients stœchiométriques sont les « vitesses » de variation des quantités par rapport à l’avancement : on les retrouve en divisant la variation de quantité par la variation d’avancement.
---
