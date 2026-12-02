---
titre: Menus, tenues et plaques
type: application
notion: Principes additif et multiplicatif
difficulte: Facile
ordre: 1

enonce: |
  1. Un restaurant propose $4$ entrées, $5$ plats et $3$ desserts.
     1. Combien de menus « entrée, plat, dessert » différents peut-on composer ?
     2. Le restaurant propose aussi des formules « entrée et plat » ou « plat et dessert ». Combien de formules à deux éléments existe-t-il ?
  2. Léa possède $3$ pantalons, $5$ tee-shirts et $2$ paires de chaussures. Combien de tenues différentes peut-elle composer ?
  3. On imagine des plaques d’immatriculation de la forme « deux lettres, trois chiffres, deux lettres » (par exemple AB-123-CD), en utilisant les $26$ lettres de l’alphabet et les $10$ chiffres. Combien de plaques peut-on fabriquer ?
  4. Combien existe-t-il de nombres entiers à trois chiffres (de $100$ à $999$) ? Combien d’entre eux n’ont que des chiffres impairs ?

indices:
  - |
    Quand on fait des choix successifs (une entrée **puis** un plat **puis** un dessert), on multiplie les nombres de possibilités. Quand on distingue des cas qui ne se recoupent pas (formule « entrée et plat » **ou** formule « plat et dessert »), on additionne.
  - |
    Une plaque est une suite de $7$ symboles : chaque lettre a $26$ possibilités, chaque chiffre $10$. Pour un nombre à trois chiffres, le premier chiffre ne peut pas être $0$.

correction: |
  > **1.a. Démarche.** On compose un menu par trois choix successifs, indépendants les uns des autres : principe multiplicatif.

  $4 \times 5 \times 3 = 60$ menus.

  > **1.b. Démarche.** Les deux sortes de formules forment deux cas disjoints (une formule n’est pas des deux sortes à la fois) : on compte chaque cas avec le principe multiplicatif, puis on additionne.

  Formules « entrée et plat » : $4 \times 5 = 20$. Formules « plat et dessert » : $5 \times 3 = 15$. Total : $20 + 15 = 35$ formules.

  > **2. Démarche.** Trois choix successifs : principe multiplicatif.

  $3 \times 5 \times 2 = 30$ tenues.

  > **3. Démarche.** Chaque position est remplie indépendamment des autres : on multiplie les nombres de possibilités des $7$ positions.

  $26 \times 26 \times 10 \times 10 \times 10 \times 26 \times 26 = 26^4 \times 10^3 = 456\,976\,000$ plaques, soit environ $457$ millions.

  > **4. Démarche.** On choisit les chiffres un par un : $9$ choix pour le premier (pas de $0$), $10$ pour chacun des deux autres. Pour les chiffres impairs, il y a $5$ choix ($1$, $3$, $5$, $7$, $9$) à chaque position, et le $0$ n’est pas un problème puisqu’il est pair.

  - Nombres à trois chiffres : $9 \times 10 \times 10 = 900$ (on retrouve bien $999 - 100 + 1 = 900$).
  - À chiffres tous impairs : $5 \times 5 \times 5 = 125$.

  **À retenir.** Principe multiplicatif : une succession de choix indépendants donne le **produit** des nombres de possibilités. Principe additif : des cas disjoints donnent la **somme**. On vérifie, quand c’est possible, par un autre moyen (ici $999 - 100 + 1$).
---
