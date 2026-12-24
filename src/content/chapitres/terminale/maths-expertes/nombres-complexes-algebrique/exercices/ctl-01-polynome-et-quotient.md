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

  $$
  \begin{aligned}
  P(3) &= 3^3 - 5 \times 3^2 + 11 \times 3 - 15 \\
  &= 27 - 45 + 33 - 15 \\
  &= 0.
  \end{aligned}
  $$

  **Conclusion.** $3$ est une racine de $P$.

  > **2. Démarche.** Puisque $P(3) = 0$, $P(z)$ se factorise par $z - 3$. On développe et on identifie.

  **Étape 1 : développement.**

  $$
  \begin{aligned}
  &\ (z - 3)\left(az^2 + bz + c\right) \\
  =&\ az^3 + bz^2 + cz - 3az^2 - 3bz - 3c \\
  =&\ az^3 + (b - 3a)z^2 + (c - 3b)z - 3c.
  \end{aligned}
  $$

  **Étape 2 : identification avec $z^3 - 5z^2 + 11z - 15$.**

  $$
  \begin{cases} a = 1 \\ b - 3a = -5 \\ c - 3b = 11 \\ -3c = -15 \end{cases}
  \iff
  \begin{cases} a = 1 \\ b = -2 \\ c - 3b = 11 \\ c = 5 \end{cases}
  $$

  La troisième équation est bien vérifiée : $5 + 6 = 11$.

  **Conclusion.** $P(z) = (z - 3)\left(z^2 - 2z + 5\right)$.

  > **3. Démarche.** Produit nul : $z = 3$ ou $z^2 - 2z + 5 = 0$, que l’on résout avec le discriminant.

  **Étape 1 : produit nul.** $P(z) = 0 \iff z = 3 \ \text{ou}\ z^2 - 2z + 5 = 0$.

  **Étape 2 : second degré.** $\Delta = (-2)^2 - 4 \times 1 \times 5 = -16 < 0$ et $\sqrt{-\Delta} = 4$. Les solutions sont $\dfrac{2 + 4\mathrm{i}}{2} = 1 + 2\mathrm{i}$ et $\dfrac{2 - 4\mathrm{i}}{2} = 1 - 2\mathrm{i}$.

  **Conclusion.** L’équation $P(z) = 0$ a trois solutions : $3$, $z_1 = 1 + 2\mathrm{i}$ et $z_2 = 1 - 2\mathrm{i}$.

  > **4. Démarche.** On applique la définition du module, puis on calcule le produit de deux complexes conjugués.

  **Étape 1 : module.** $|z_1| = \sqrt{1^2 + 2^2} = \sqrt{5}$, donc $|z_1|^2 = 5$.

  **Étape 2 : produit.**

  $$
  \begin{aligned}
  z_1 z_2 &= (1 + 2\mathrm{i})(1 - 2\mathrm{i}) \\
  &= 1 - 4\mathrm{i}^2 \\
  &= 5.
  \end{aligned}
  $$

  **Conclusion.** On a bien $z_1 z_2 = |z_1|^2$ : c’est la formule $z\,\overline{z} = |z|^2$, car $z_2 = \overline{z_1}$.

  > **5. Démarche.** Le conjugué du dénominateur $z_2$ est $z_1$ : on multiplie en haut et en bas par $z_1$, et le dénominateur devient $z_1 z_2 = 5$.

  **Étape 1 : forme algébrique.** On multiplie le numérateur et le dénominateur par $z_1$, conjugué de $z_2$ :

  $$
  \begin{aligned}
  Q &= \frac{z_1^2}{z_2 z_1} \\
  &= \frac{(1 + 2\mathrm{i})^2}{5} \\
  &= \frac{1 + 4\mathrm{i} - 4}{5} \\
  &= -\frac{3}{5} + \frac{4}{5}\mathrm{i}.
  \end{aligned}
  $$

  **Étape 2 : module.** Le module d’un quotient est le quotient des modules, et $|z_2| = |z_1|$ :

  $$
  \begin{aligned}
  |Q| &= \frac{|z_1|}{|z_2|} \\
  &= \frac{\sqrt{5}}{\sqrt{5}} \\
  &= 1.
  \end{aligned}
  $$

  *Vérification :* $\sqrt{\dfrac{9}{25} + \dfrac{16}{25}} = \sqrt{1} = 1$.

  > **6. Démarche.** La somme d’un nombre et de son conjugué est le double de sa partie réelle, donc un réel.

  **Étape 1 : justification.** Pour tout complexe, $Q + \overline{Q} = 2\operatorname{Re}(Q)$ : c’est un réel.

  **Étape 2 : valeur.** $\operatorname{Re}(Q) = -\dfrac{3}{5}$ d’après la question 5.

  **Conclusion.** $Q + \overline{Q} = 2 \times \left(-\dfrac{3}{5}\right) = -\dfrac{6}{5}$.

  **À retenir.** Racine évidente, factorisation par identification, puis discriminant : c’est le schéma classique pour le degré $3$. Le quotient de deux complexes conjugués non nuls a toujours un module égal à $1$, puisque $|z_2| = \left|\overline{z_1}\right| = |z_1|$.
---
