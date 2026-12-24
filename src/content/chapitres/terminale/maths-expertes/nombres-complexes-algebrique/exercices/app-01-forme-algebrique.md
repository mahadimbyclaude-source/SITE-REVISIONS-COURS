---
titre: Calculer sous forme algébrique
type: application
notion: Forme algébrique et opérations
difficulte: Facile
ordre: 1

enonce: |
  On considère les nombres complexes $z_1 = 3 - 2\mathrm{i}$ et $z_2 = -1 + 4\mathrm{i}$.

  1. Donner la partie réelle et la partie imaginaire de $z_1$ et de $z_2$.
  2. Écrire sous forme algébrique $z_1 + z_2$ et $z_1 - 2z_2$.
  3. Écrire sous forme algébrique $z_1 z_2$ et $\mathrm{i}z_1 + z_2$.
  4. Écrire sous forme algébrique $z_1^2$ et $z_2^2$.

indices:
  - |
    On calcule avec $\mathrm{i}$ comme avec une lettre, en regroupant d’un côté les termes réels et de l’autre les termes en $\mathrm{i}$.
  - |
    Pour les produits et les carrés, développe (identités remarquables comprises), puis remplace $\mathrm{i}^2$ par $-1$.

correction: |
  > **1. Démarche.** On lit la forme algébrique $a + \mathrm{i}b$ : la partie réelle est $a$, la partie imaginaire est le **réel** $b$, sans le $\mathrm{i}$.

  | Nombre | Partie réelle | Partie imaginaire |
  | --- | --- | --- |
  | $z_1 = 3 - 2\mathrm{i}$ | $\operatorname{Re}(z_1) = 3$ | $\operatorname{Im}(z_1) = -2$ |
  | $z_2 = -1 + 4\mathrm{i}$ | $\operatorname{Re}(z_2) = -1$ | $\operatorname{Im}(z_2) = 4$ |

  *Attention :* la partie imaginaire de $z_1$ est $-2$, et non $-2\mathrm{i}$.

  > **2. Démarche.** Pour une somme, on ajoute les parties réelles entre elles et les parties imaginaires entre elles.

  **Première somme.**

  $$
  \begin{aligned}
  z_1 + z_2 &= (3 - 2\mathrm{i}) + (-1 + 4\mathrm{i}) \\
  &= (3 - 1) + \mathrm{i}(-2 + 4) \\
  &= 2 + 2\mathrm{i}.
  \end{aligned}
  $$

  **Deuxième calcul.** On multiplie d’abord $z_2$ par $-2$ :

  $$
  \begin{aligned}
  z_1 - 2z_2 &= 3 - 2\mathrm{i} - 2(-1 + 4\mathrm{i}) \\
  &= 3 - 2\mathrm{i} + 2 - 8\mathrm{i} \\
  &= 5 - 10\mathrm{i}.
  \end{aligned}
  $$

  > **3. Démarche.** On développe le produit terme à terme, puis on remplace $\mathrm{i}^2$ par $-1$ avant de regrouper.

  **Premier produit.**

  $$
  \begin{aligned}
  z_1 z_2 &= (3 - 2\mathrm{i})(-1 + 4\mathrm{i}) \\
  &= -3 + 12\mathrm{i} + 2\mathrm{i} - 8\mathrm{i}^2 \\
  &= -3 + 14\mathrm{i} + 8 \\
  &= 5 + 14\mathrm{i}.
  \end{aligned}
  $$

  À la troisième ligne, on a remplacé $-8\mathrm{i}^2$ par $8$, car $\mathrm{i}^2 = -1$.

  **Deuxième calcul.**

  $$
  \begin{aligned}
  \mathrm{i}z_1 + z_2 &= 3\mathrm{i} - 2\mathrm{i}^2 + (-1 + 4\mathrm{i}) \\
  &= 3\mathrm{i} + 2 - 1 + 4\mathrm{i} \\
  &= 1 + 7\mathrm{i}.
  \end{aligned}
  $$

  > **4. Démarche.** On utilise les identités remarquables $(a - b)^2$ et $(a + b)^2$, valables dans $\C$.

  **Carré de $z_1$.** Avec $(a - b)^2 = a^2 - 2ab + b^2$ :

  $$
  \begin{aligned}
  z_1^2 &= (3 - 2\mathrm{i})^2 \\
  &= 9 - 12\mathrm{i} + 4\mathrm{i}^2 \\
  &= 9 - 12\mathrm{i} - 4 \\
  &= 5 - 12\mathrm{i}.
  \end{aligned}
  $$

  **Carré de $z_2$.** Avec $(a + b)^2 = a^2 + 2ab + b^2$ :

  $$
  \begin{aligned}
  z_2^2 &= (-1 + 4\mathrm{i})^2 \\
  &= 1 - 8\mathrm{i} + 16\mathrm{i}^2 \\
  &= 1 - 8\mathrm{i} - 16 \\
  &= -15 - 8\mathrm{i}.
  \end{aligned}
  $$

  **À retenir.** On calcule dans $\C$ comme dans $\R$, avec une seule règle en plus : $\mathrm{i}^2 = -1$. Une forme algébrique se termine toujours par un regroupement « partie réelle $+ \, \mathrm{i} \times$ partie imaginaire ».
---
