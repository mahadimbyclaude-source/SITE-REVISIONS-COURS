---
titre: Un polynôme de degré 3 et ses racines
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - nombres-complexes-algebrique
ordre: 1

enonce: |
  On considère le polynôme $P$ défini sur $\C$ par $P(z) = z^3 - 5z^2 + 11z - 15$.

  1. Calculer $P(3)$.
  2. Déterminer les réels $a$, $b$, $c$ tels que, pour tout $z \in \C$, $P(z) = (z - 3)\left(az^2 + bz + c\right)$.
  3. Résoudre dans $\C$ l’équation $P(z) = 0$. On notera $z_1$ la solution de partie imaginaire positive et $z_2$ celle de partie imaginaire négative.
  4. Calculer $|z_1|$, puis vérifier que $z_1 z_2 = |z_1|^2$.
  5. Écrire $Q = \dfrac{z_1}{z_2}$ sous forme algébrique, puis calculer $|Q|$.
  6. Justifier sans calcul que $Q + \overline{Q}$ est un réel et donner sa valeur.

indices:
  - |
    Développe $(z - 3)\left(az^2 + bz + c\right)$ et identifie les coefficients avec ceux de $P(z)$. Le trinôme obtenu a un discriminant négatif.
  - |
    $z_1$ et $z_2$ sont conjuguées : $z_1 z_2 = z_1\,\overline{z_1}$. Pour $Q$, multiplie en haut et en bas par le conjugué de $z_2$, c’est-à-dire par $z_1$.
  - |
    Pour la question 6, $Q + \overline{Q} = 2\operatorname{Re}(Q)$.

correction: |
  > **1. Démarche.** On remplace $z$ par $3$ ; un résultat nul indique que $3$ est une racine.

  $P(3) = 27 - 45 + 33 - 15 = 0$.

  > **2. Démarche.** Puisque $P(3) = 0$, $P(z)$ se factorise par $z - 3$. On développe et on identifie.

  $$
  (z - 3)\left(az^2 + bz + c\right) = az^3 + (b - 3a)z^2 + (c - 3b)z - 3c.
  $$

  Par identification, on obtient un système (une équation par puissance de $z$) :

  $$
  \begin{cases} a = 1 \\ b - 3a = -5 \\ c - 3b = 11 \\ -3c = -15 \end{cases}
  \iff
  \begin{cases} a = 1 \\ b = -2 \\ c - 3b = 11 \\ c = 5 \end{cases}
  $$

  On obtient $a = 1$, $b = -2$, $c = 5$, et la troisième égalité est vérifiée : $5 + 6 = 11$.

  Donc $P(z) = (z - 3)\left(z^2 - 2z + 5\right)$.

  > **3. Démarche.** Produit nul : $z = 3$ ou $z^2 - 2z + 5 = 0$, que l’on résout avec le discriminant.

  $\Delta = 4 - 20 = -16 < 0$, d’où les solutions $\dfrac{2 \pm 4\mathrm{i}}{2} = 1 \pm 2\mathrm{i}$.

  L’équation $P(z) = 0$ a trois solutions : $3$, $z_1 = 1 + 2\mathrm{i}$ et $z_2 = 1 - 2\mathrm{i}$.

  > **4. Démarche.** On applique la définition du module, puis on calcule le produit de deux complexes conjugués.

  $|z_1| = \sqrt{1 + 4} = \sqrt{5}$. Et $z_1 z_2 = (1 + 2\mathrm{i})(1 - 2\mathrm{i}) = 1 - 4\mathrm{i}^2 = 5 = |z_1|^2$.

  > **5. Démarche.** Le conjugué du dénominateur $z_2$ est $z_1$ : on multiplie en haut et en bas par $z_1$, et le dénominateur devient $z_1 z_2 = 5$.

  $$
  Q = \frac{z_1}{z_2} = \frac{z_1^2}{z_1 z_2} = \frac{(1 + 2\mathrm{i})^2}{5} = \frac{1 + 4\mathrm{i} - 4}{5} = -\frac{3}{5} + \frac{4}{5}\mathrm{i}.
  $$

  Pour le module, on utilise le quotient : $|Q| = \dfrac{|z_1|}{|z_2|} = \dfrac{\sqrt{5}}{\sqrt{5}} = 1$. On le retrouve avec la forme algébrique : $\sqrt{\dfrac{9}{25} + \dfrac{16}{25}} = 1$.

  > **6. Démarche.** La somme d’un nombre et de son conjugué est le double de sa partie réelle, donc un réel.

  $Q + \overline{Q} = 2\operatorname{Re}(Q) = 2 \times \left(-\dfrac{3}{5}\right) = -\dfrac{6}{5}$.

  Conclusion : $P(z) = (z - 3)\left(z^2 - 2z + 5\right)$, les solutions de $P(z) = 0$ sont $3$ et $1 \pm 2\mathrm{i}$, et $Q = -\dfrac{3}{5} + \dfrac{4}{5}\mathrm{i}$ est de module $1$ avec $Q + \overline{Q} = -\dfrac{6}{5}$.

  **À retenir.** Racine évidente, factorisation par identification, puis discriminant : c’est le schéma classique pour le degré $3$. Le quotient de deux complexes conjugués non nuls a toujours un module égal à $1$, puisque $|z_2| = \left|\overline{z_1}\right| = |z_1|$.
---
