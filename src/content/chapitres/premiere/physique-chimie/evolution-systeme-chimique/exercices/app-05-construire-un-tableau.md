---
titre: Construire un tableau d’avancement
type: application
notion: Avancement et tableau d’avancement
difficulte: Facile
ordre: 5

enonce: |
  Le propane $\mathrm{C_3H_8}$ brûle dans le dioxygène selon la réaction :

  $$
  \mathrm{C_3H_8} + 5\,\mathrm{O_2} \to 3\,\mathrm{CO_2} + 4\,\mathrm{H_2O}
  $$

  À l’état initial, on dispose de $0,20$ mol de propane et de $1,5$ mol de dioxygène.

  1. Construire le tableau d’avancement (états initial, en cours et final).
  2. Déterminer l’avancement maximal et le réactif limitant.
  3. Compléter la ligne de l’état final, en supposant la transformation totale.
  4. Vérifier que la masse se conserve, avec $M(\mathrm{C_3H_8}) = 44,0$ g·mol⁻¹, $M(\mathrm{O_2}) = 32,0$ g·mol⁻¹, $M(\mathrm{CO_2}) = 44,0$ g·mol⁻¹ et $M(\mathrm{H_2O}) = 18,0$ g·mol⁻¹.

indices:
  - |
    Ligne « en cours » : $0,20 - x$ pour le propane, $1,5 - 5x$ pour le dioxygène, $3x$ et $4x$ pour les produits.
  - |
    Cherche la valeur de $x$ qui annule chaque quantité de réactif, et garde la plus petite. Pour la question 4, calcule la masse totale avant et après avec $m = n \times M$.

correction: |
  > **1. Démarche.** On écrit les quantités initiales, puis on retire $a\,x$ pour chaque réactif et on ajoute $c\,x$ pour chaque produit.

  <div class="tableau-defilant">

  | État | Avancement (mol) | $n(\mathrm{C_3H_8})$ | $n(\mathrm{O_2})$ | $n(\mathrm{CO_2})$ | $n(\mathrm{H_2O})$ |
  | --- | --- | --- | --- | --- | --- |
  | Initial | $0$ | $0,20$ | $1,5$ | $0$ | $0$ |
  | En cours | $x$ | $0,20 - x$ | $1,5 - 5x$ | $3x$ | $4x$ |
  | Final | $x_{\max}$ | $0,20 - x_{\max}$ | $1,5 - 5x_{\max}$ | $3x_{\max}$ | $4x_{\max}$ |

  </div>

  Toutes les quantités sont en moles.

  > **2. Démarche.** Pour chaque réactif, on cherche l’avancement qui l’épuiserait ; la réaction s’arrête à la plus petite de ces valeurs.

  - Propane : $0,20 - x = 0$, soit $x = 0,20$ mol.
  - Dioxygène : $1,5 - 5x = 0$, soit $x = 0,30$ mol.

  Donc $x_{\max} = 0,20$ mol et le propane est le réactif limitant.

  > **3. Démarche.** On remplace $x$ par $x_{\max} = 0,20$ mol dans la ligne « en cours ».

  $n(\mathrm{C_3H_8}) = 0$ ; $n(\mathrm{O_2}) = 1,5 - 1,0 = 0,50$ mol ; $n(\mathrm{CO_2}) = 0,60$ mol ; $n(\mathrm{H_2O}) = 0,80$ mol.

  > **4. Démarche.** On calcule la masse de chaque espèce avec $m = n \times M$ et on additionne, avant et après.

  Avant : $0,20 \times 44,0 + 1,5 \times 32,0 = 8,8 + 48,0 = 56,8$ g.

  Après : $0,50 \times 32,0 + 0,60 \times 44,0 + 0,80 \times 18,0 = 16,0 + 26,4 + 14,4 = 56,8$ g.

  La masse totale est la même : les atomes ont seulement été réarrangés.

  **À retenir.** Le tableau d’avancement se remplit toujours de la même façon : quantités initiales, puis $-a\,x$ pour les réactifs et $+c\,x$ pour les produits. La conservation de la masse est un bon moyen de vérifier ses calculs.
---
