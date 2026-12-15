---
titre: Utiliser le conjugué
type: application
notion: Conjugué
difficulte: Facile
ordre: 3

enonce: |
  1. Soit $w = 2 + 5\mathrm{i}$. Calculer $\overline{w}$, $w + \overline{w}$ et $w\,\overline{w}$.
  2. Soit $z$ un nombre complexe quelconque. On pose $A = z^2 + \overline{z}^{\,2}$ et $B = z^2 - \overline{z}^{\,2}$.
     - **a.** Calculer $\overline{A}$ et en déduire que $A$ est un réel.
     - **b.** Montrer de même que $B$ est un imaginaire pur.
  3. Vérifier ces deux résultats pour $z = 1 + 2\mathrm{i}$ en calculant $A$ et $B$.

indices:
  - |
    Un nombre $Z$ est réel si et seulement si $\overline{Z} = Z$, et imaginaire pur si et seulement si $\overline{Z} = -Z$.
  - |
    Utilise les règles $\overline{z + z'} = \overline{z} + \overline{z'}$, $\overline{z^2} = \overline{z}^{\,2}$ et $\overline{\overline{z}} = z$.

correction: |
  > **1. Démarche.** On change le signe de la partie imaginaire pour obtenir le conjugué, puis on applique les formules $w + \overline{w} = 2\operatorname{Re}(w)$ et $w\,\overline{w} = a^2 + b^2$.

  $\overline{w} = 2 - 5\mathrm{i}$, $w + \overline{w} = 4$ et $w\,\overline{w} = 2^2 + 5^2 = 29$.

  > **2.a. Démarche.** On calcule le conjugué de $A$ avec les règles du cours, sans passer par la forme algébrique de $z$.

  $$
  \overline{A} = \overline{z^2} + \overline{\overline{z}^{\,2}} = \overline{z}^{\,2} + \overline{\overline{z}}^{\,2} = \overline{z}^{\,2} + z^2 = A.
  $$

  Comme $\overline{A} = A$, le nombre $A$ est réel.

  > **2.b. Démarche.** Même calcul : cette fois, on doit trouver $\overline{B} = -B$.

  $$
  \overline{B} = \overline{z}^{\,2} - z^2 = -\left(z^2 - \overline{z}^{\,2}\right) = -B.
  $$

  Comme $\overline{B} = -B$, le nombre $B$ est imaginaire pur.

  > **3. Démarche.** On calcule $z^2$ et $\overline{z}^{\,2}$, puis leur somme et leur différence.

  Avec $z = 1 + 2\mathrm{i}$ : $z^2 = 1 + 4\mathrm{i} + 4\mathrm{i}^2 = -3 + 4\mathrm{i}$ et $\overline{z}^{\,2} = (1 - 2\mathrm{i})^2 = -3 - 4\mathrm{i}$.

  Donc $A = -3 + 4\mathrm{i} - 3 - 4\mathrm{i} = -6$, qui est bien réel, et $B = (-3 + 4\mathrm{i}) - (-3 - 4\mathrm{i}) = 8\mathrm{i}$, qui est bien imaginaire pur.

  Conclusion : pour tout $z$, $z^2 + \overline{z}^{\,2}$ est réel et $z^2 - \overline{z}^{\,2}$ est imaginaire pur.

  **À retenir.** Pour montrer qu’un nombre est réel ou imaginaire pur sans le développer, on calcule son conjugué. On peut aussi remarquer que $A = Z + \overline{Z} = 2\operatorname{Re}(Z)$ et $B = Z - \overline{Z} = 2\mathrm{i}\operatorname{Im}(Z)$ avec $Z = z^2$.
---
