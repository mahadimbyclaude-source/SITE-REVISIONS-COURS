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

  **Étape 1 : conjugué.** On change le signe de la partie imaginaire : $\overline{w} = 2 - 5\mathrm{i}$.

  **Étape 2 : somme.** $w + \overline{w} = (2 + 5\mathrm{i}) + (2 - 5\mathrm{i}) = 4$. C’est bien $2\operatorname{Re}(w)$.

  **Étape 3 : produit.**

  $$
  \begin{aligned}
  w\,\overline{w} &= 2^2 + 5^2 \\
  &= 4 + 25 \\
  &= 29.
  \end{aligned}
  $$

  > **2.a. Démarche.** On calcule le conjugué de $A$ avec les règles du cours, sans passer par la forme algébrique de $z$.

  **Étape 1 : conjugué de $A$.** Le conjugué d’une somme est la somme des conjugués, le conjugué d’une puissance est la puissance du conjugué, et $\overline{\overline{z}} = z$ :

  $$
  \begin{aligned}
  \overline{A} &= \overline{z^2} + \overline{\overline{z}^{\,2}} \\
  &= \overline{z}^{\,2} + z^2 \\
  &= A.
  \end{aligned}
  $$

  **Conclusion.** $\overline{A} = A$, donc $A$ est un réel.

  > **2.b. Démarche.** Même calcul : cette fois, on doit trouver $\overline{B} = -B$.

  **Étape 1 : conjugué de $B$.** Avec les mêmes règles :

  $$
  \begin{aligned}
  \overline{B} &= \overline{z^2} - \overline{\overline{z}^{\,2}} \\
  &= \overline{z}^{\,2} - z^2 \\
  &= -\left(z^2 - \overline{z}^{\,2}\right) \\
  &= -B.
  \end{aligned}
  $$

  **Conclusion.** $\overline{B} = -B$, donc $B$ est un imaginaire pur.

  > **3. Démarche.** On calcule $z^2$ et $\overline{z}^{\,2}$, puis leur somme et leur différence.

  **Étape 1 : les deux carrés.**

  $$
  \begin{aligned}
  z^2 &= (1 + 2\mathrm{i})^2 \\
  &= 1 + 4\mathrm{i} - 4 \\
  &= -3 + 4\mathrm{i} \\
  \overline{z}^{\,2} &= (1 - 2\mathrm{i})^2 \\
  &= 1 - 4\mathrm{i} - 4 \\
  &= -3 - 4\mathrm{i}
  \end{aligned}
  $$

  **Étape 2 : somme et différence.**

  $$
  \begin{aligned}
  A &= (-3 + 4\mathrm{i}) + (-3 - 4\mathrm{i}) = -6 \\
  B &= (-3 + 4\mathrm{i}) - (-3 - 4\mathrm{i}) = 8\mathrm{i}
  \end{aligned}
  $$

  **Conclusion.** $A = -6$ est bien réel, et $B = 8\mathrm{i}$ est bien imaginaire pur.

  **À retenir.** Pour montrer qu’un nombre est réel ou imaginaire pur sans le développer, on calcule son conjugué. On peut aussi remarquer que $A = Z + \overline{Z} = 2\operatorname{Re}(Z)$ et $B = Z - \overline{Z} = 2\mathrm{i}\operatorname{Im}(Z)$ avec $Z = z^2$.
---
