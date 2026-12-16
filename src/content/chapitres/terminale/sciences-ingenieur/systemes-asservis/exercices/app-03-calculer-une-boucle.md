---
titre: Calculer une sortie en boucle fermée
type: application
notion: Fonction de transfert en boucle fermée
difficulte: Facile
ordre: 3

enonce: |
  Un système asservi, à retour unitaire ($B = 1$), comporte un correcteur de gain $K_c = 3$ et un système de gain $G = 3$, en série. La consigne vaut $C = 50$.

  1. Calculer le gain $A$ de la chaîne directe.
  2. Calculer la sortie en régime permanent, puis l’écart statique (en valeur et en %).
  3. Vérifier que $S = A\,\varepsilon$.
  4. Quelle serait la sortie en boucle ouverte (sans retour, l’entrée du correcteur étant la consigne) ?

indices:
  - |
    Blocs en série : $A = K_c \times G$.
  - |
    $S = \dfrac{A}{1 + A\,B}\,C$ et $\varepsilon = \dfrac{C}{1 + A\,B}$.

correction: |
  > **1. Démarche.** Produit des gains en série.

  $A = 3 \times 3 = 9$.

  > **2. Démarche.** Formule de la boucle fermée, avec $B = 1$.

  $S = \dfrac{9}{10} \times 50 = 45$ et $\varepsilon = \dfrac{50}{10} = 5$, soit $10$ % de la consigne.

  > **3. Démarche.** On calcule $A\,\varepsilon$.

  $9 \times 5 = 45 = S$ : c’est cohérent.

  > **4. Démarche.** Sans retour, $S = A\,C$.

  $S = 9 \times 50 = 450$ : la sortie n’a rien à voir avec la consigne. La boucle fermée ramène la sortie près de la consigne.

  **À retenir.** En boucle fermée à retour unitaire, $S = \dfrac{A}{1 + A}\,C$ : la sortie est toujours un peu inférieure à la consigne (pour un correcteur proportionnel), d’autant moins que $A$ est grand.
---
