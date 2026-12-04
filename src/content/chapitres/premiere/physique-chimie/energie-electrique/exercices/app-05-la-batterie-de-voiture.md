---
titre: La batterie de voiture
type: application
notion: Source réelle de tension
difficulte: Facile
ordre: 5

enonce: |
  Une batterie de voiture a une force électromotrice $E = 12,6$ V et une résistance interne $r = 0,020\ \Omega$.

  1. Quelle est la tension à ses bornes quand aucun appareil n’est branché ?
  2. Calculer la tension à ses bornes quand les phares, allumés, consomment $10$ A.
  3. Au démarrage, le démarreur appelle un courant de $150$ A. Calculer la tension aux bornes de la batterie. Expliquer pourquoi les phares faiblissent quand on démarre.
  4. Calculer l’intensité de court-circuit de la batterie. Pourquoi faut-il retirer ses bagues et sa montre pour intervenir sur une batterie ?
  5. Une pile plate a pour caractéristiques $E = 4,5$ V et $r = 1,5\ \Omega$. Calculer son intensité de court-circuit et comparer.

indices:
  - |
    Modèle de la source réelle : $U = E - r\,I$.
  - |
    En court-circuit, $U = 0$ et $I_\text{cc} = \dfrac{E}{r}$.

correction: |
  > **1. Démarche.** Sans appareil branché, $I = 0$.

  $U = E = 12,6$ V.

  > **2. Démarche.** On applique $U = E - r\,I$.

  $$
  U = 12,6 - 0,020 \times 10 = 12,4\ \text{V}
  $$

  > **3. Démarche.** Même calcul avec un courant beaucoup plus grand.

  $$
  U = 12,6 - 0,020 \times 150 = 9,6\ \text{V}
  $$

  La tension aux bornes de la batterie chute de $3,0$ V : les phares, branchés sur cette tension, reçoivent une puissance plus faible et éclairent moins.

  > **4. Démarche.** $I_\text{cc} = \dfrac{E}{r}$.

  $$
  I_\text{cc} = \frac{12,6}{0,020} = 630\ \text{A}
  $$

  Une bague ou un bracelet métallique qui toucherait les deux bornes (ou une borne et la carrosserie) provoquerait un court-circuit : un courant de plusieurs centaines d’ampères le traverserait et le porterait au rouge par effet Joule, causant de graves brûlures.

  > **5. Démarche.** Même formule pour la pile.

  $I_\text{cc} = \dfrac{4,5}{1,5} = 3,0$ A, soit $210$ fois moins que la batterie. La très faible résistance interne de la batterie lui permet de fournir de forts courants, mais rend un court-circuit bien plus dangereux.

  **À retenir.** La tension d’une source réelle baisse d’autant plus que l’intensité débitée est grande : $U = E - r\,I$. Plus la résistance interne est faible, plus l’intensité de court-circuit $\dfrac{E}{r}$ est élevée.
---
