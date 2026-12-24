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

  **Étape 1 : les choix.** On choisit une entrée ($4$ possibilités), puis un plat ($5$ possibilités), puis un dessert ($3$ possibilités).

  **Étape 2 : calcul.** $4 \times 5 \times 3 = 60$.

  **Conclusion.** On peut composer $60$ menus différents.

  > **1.b. Démarche.** Les deux sortes de formules forment deux cas disjoints (une formule n’est pas des deux sortes à la fois) : on compte chaque cas avec le principe multiplicatif, puis on additionne.

  **Étape 1 : formules « entrée et plat ».** $4 \times 5 = 20$.

  **Étape 2 : formules « plat et dessert ».** $5 \times 3 = 15$.

  **Étape 3 : somme.** Les deux cas sont disjoints, donc on additionne : $20 + 15 = 35$.

  **Conclusion.** Il existe $35$ formules à deux éléments.

  > **2. Démarche.** Trois choix successifs : principe multiplicatif.

  On choisit un pantalon ($3$ possibilités), puis un tee-shirt ($5$), puis une paire de chaussures ($2$) : $3 \times 5 \times 2 = 30$.

  **Conclusion.** Léa peut composer $30$ tenues.

  > **3. Démarche.** Chaque position est remplie indépendamment des autres : on multiplie les nombres de possibilités des $7$ positions.

  **Étape 1 : possibilités par position.** Il y a $4$ positions pour des lettres ($26$ possibilités chacune) et $3$ positions pour des chiffres ($10$ possibilités chacune).

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  26^2 \times 10^3 \times 26^2 &= 26^4 \times 10^3 \\
  &= 456\,976 \times 1\,000 \\
  &= 456\,976\,000.
  \end{aligned}
  $$

  **Conclusion.** On peut fabriquer $456\,976\,000$ plaques, soit environ $457$ millions.

  > **4. Démarche.** On choisit les chiffres un par un : $9$ choix pour le premier (pas de $0$), $10$ pour chacun des deux autres. Pour les chiffres impairs, il y a $5$ choix ($1$, $3$, $5$, $7$, $9$) à chaque position, et le $0$ n’est pas un problème puisqu’il est pair.

  **Étape 1 : tous les nombres à trois chiffres.** Le premier chiffre va de $1$ à $9$, les deux autres de $0$ à $9$ : $9 \times 10 \times 10 = 900$.

  **Étape 2 : chiffres tous impairs.** Chaque position a $5$ possibilités : $5 \times 5 \times 5 = 125$.

  **Conclusion.** Il y a $900$ nombres à trois chiffres, dont $125$ n’ont que des chiffres impairs.

  *Vérification :* de $100$ à $999$, il y a $999 - 100 + 1 = 900$ entiers.

  **À retenir.** Principe multiplicatif : une succession de choix indépendants donne le **produit** des nombres de possibilités. Principe additif : des cas disjoints donnent la **somme**. On vérifie, quand c’est possible, par un autre moyen (ici $999 - 100 + 1$).
---
