---
titre: Suite arithmétique connue par deux termes
type: application
notion: Suites arithmétiques
difficulte: Moyen
ordre: 7

enonce: |
  Soit $(u_n)$ une suite arithmétique telle que $u_3 = 11$ et $u_8 = 26$.

  1. Déterminer la raison $r$ puis le premier terme $u_0$.
  2. Exprimer $u_n$ en fonction de $n$.
  3. Pour quelle valeur de $n$ a-t-on $u_n = 101$ ?

indices:
  - |
    Relie $u_8$ et $u_3$ avec la formule $u_n = u_p + (n - p)r$.
  - |
    $u_8 = u_3 + 5r$, donc $r = \dfrac{u_8 - u_3}{5}$. Ensuite $u_0 = u_3 - 3r$, et la dernière question est une équation en $n$.

correction: |
  > **1. Démarche.** On connaît deux termes, de rangs $3$ et $8$. Pour passer de $u_3$ à $u_8$, on ajoute $8 - 3 = 5$ fois la raison : cela donne une équation d’inconnue $r$.

  **Étape 1 : raison.** Pour une suite arithmétique, $u_n = u_p + (n - p)r$. Avec $n = 8$ et $p = 3$ :

  $$
  \begin{aligned}
  u_8 = u_3 + 5r &\iff 26 = 11 + 5r \\
  &\iff 5r = 15 \\
  &\iff r = 3.
  \end{aligned}
  $$

  **Étape 2 : premier terme.** Pour passer de $u_0$ à $u_3$, on ajoute $3$ fois la raison : $u_3 = u_0 + 3r$. Donc

  $$
  \begin{aligned}
  u_0 &= u_3 - 3r \\
  &= 11 - 3 \times 3 \\
  &= 11 - 9 \\
  &= 2.
  \end{aligned}
  $$

  **Conclusion.** La raison est $r = 3$ et le premier terme est $u_0 = 2$.

  > **2. Démarche.** On applique $u_n = u_0 + nr$ avec les valeurs trouvées.

  Pour tout $n \in \N$, $u_n = 2 + 3n$.

  *Vérification avec les données :* $2 + 3 \times 3 = 11$ et $2 + 3 \times 8 = 26$.

  > **3. Démarche.** On cherche le **rang** $n$ du terme qui vaut $101$ : on résout l’équation $u_n = 101$ et on vérifie que la solution est bien un entier naturel.

  $$
  \begin{aligned}
  & 2 + 3n = 101 \\
  \iff\ & 3n = 99 \\
  \iff\ & n = 33.
  \end{aligned}
  $$

  $33$ est bien un entier naturel.

  **Conclusion.** $u_n = 101$ pour $n = 33$.

  **À retenir.** Entre $u_p$ et $u_n$, il y a $n - p$ fois la raison : c’est la clé de tous les exercices où l’on connaît deux termes. Si l’on trouvait un $n$ non entier à la question 3, on conclurait qu’aucun terme de la suite ne vaut $101$.
---
