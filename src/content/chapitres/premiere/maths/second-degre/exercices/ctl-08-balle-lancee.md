---
titre: Une balle lancée du haut d’une falaise
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - second-degre
  - Fonctions (Seconde)
ordre: 8
enonce: |
  Du haut d’une falaise, on lance une balle vers le haut. Sa hauteur au-dessus de la mer, en mètres, $t$ secondes après le lancer, est donnée par

  $$
  h(t) = -5t^2 + 20t + 25,
  $$

  tant que la balle n’est pas tombée dans l’eau.

  1. De quelle hauteur la balle est-elle lancée ?
  2. Montrer que, pour tout réel $t$, $h(t) = -5(t - 2)^2 + 45$.
  3. À quel instant la balle atteint-elle sa hauteur maximale ? Quelle est cette hauteur ?
  4. Au bout de combien de temps la balle tombe-t-elle dans la mer ?
  5. Pendant combien de temps la balle est-elle à au moins $40$ m au-dessus de la mer ?
  6. À quel instant la balle repasse-t-elle à la hauteur du haut de la falaise ?
indices:
  - |
    Le lancer a lieu à l’instant $t = 0$. La forme canonique donne directement le maximum. Pour la question 4, divise l’équation $h(t) = 0$ par $-5$ et cherche une racine évidente.
  - |
    Question 4 : $t = -1$ est une racine évidente de $t^2 - 4t - 5$, et le produit des racines vaut $\dfrac{c}{a}$. Question 5 : en divisant une inéquation par un nombre négatif, on change son sens. Question 6 : $h(t) = 25$ se factorise par $t$.
correction: |
  > **1. Démarche.** Le lancer a lieu à l’instant $t = 0$.

  $$
  h(0) = -5 \times 0^2 + 20 \times 0 + 25 = 25.
  $$

  **Conclusion.** La balle est lancée à $25$ m au-dessus de la mer : c’est la hauteur de la falaise.

  > **2. Démarche.** On développe la forme proposée et on retrouve $h(t)$.

  Pour tout réel $t$ :

  $$
  \begin{aligned}
  -5(t - 2)^2 + 45 &= -5\left(t^2 - 4t + 4\right) + 45 \\
  &= -5t^2 + 20t - 20 + 45 \\
  &= -5t^2 + 20t + 25 \\
  &= h(t).
  \end{aligned}
  $$

  > **3. Démarche.** Dans la forme canonique, le carré est toujours positif ou nul. Comme $a = -5 < 0$, le terme $-5(t - 2)^2$ est négatif ou nul : $h$ atteint son maximum quand il s’annule.

  **Étape 1 : majoration.** Pour tout réel $t$, $(t - 2)^2 \geq 0$. On multiplie par $-5$, qui est négatif, donc le sens de l’inégalité change :

  $$
  \begin{aligned}
  -5(t - 2)^2 &\leq 0 \\
  -5(t - 2)^2 + 45 &\leq 45 \\
  h(t) &\leq 45.
  \end{aligned}
  $$

  **Étape 2 : cas d’égalité.** On a $h(t) = 45$ si et seulement si $(t - 2)^2 = 0$, c’est-à-dire $t = 2$.

  **Conclusion.** La balle atteint sa hauteur maximale, $45$ m, au bout de $2$ secondes.

  > **4. Démarche.** On résout $h(t) = 0$ avec $t \geq 0$. On simplifie par $-5$, puis on utilise une racine évidente et le produit des racines.

  **Étape 1 : simplification.** La balle tombe dans la mer quand sa hauteur est nulle. On divise les deux membres par $-5$ :

  $$
  \begin{aligned}
  h(t) = 0 &\iff -5t^2 + 20t + 25 = 0 \\
  &\iff t^2 - 4t - 5 = 0.
  \end{aligned}
  $$

  **Étape 2 : racines.** $-1$ est une racine évidente :

  $$
  \begin{aligned}
  (-1)^2 - 4 \times (-1) - 5 &= 1 + 4 - 5 \\
  &= 0.
  \end{aligned}
  $$

  Le produit des racines vaut $\dfrac{c}{a} = -5$ : l’autre racine $t_2$ vérifie $-1 \times t_2 = -5$, donc $t_2 = 5$.

  **Étape 3 : tri.** Le temps $t$ est positif : on rejette $-1$.

  **Conclusion.** La balle tombe dans la mer au bout de $5$ secondes.

  > **5. Démarche.** On résout l’inéquation $h(t) \geq 40$. En divisant par $-5$, nombre négatif, on change le sens de l’inégalité.

  **Étape 1 : se ramener à $0$.**

  $$
  \begin{aligned}
  & h(t) \geq 40 \\
  \iff\ & -5t^2 + 20t + 25 \geq 40 \\
  \iff\ & -5t^2 + 20t - 15 \geq 0 \\
  \iff\ & t^2 - 4t + 3 \leq 0.
  \end{aligned}
  $$

  À la dernière ligne, on a divisé par $-5$, qui est négatif : le sens de l’inégalité change.

  **Étape 2 : racines.** $1$ est une racine évidente, car $1 - 4 + 3 = 0$. Le produit des racines vaut $\dfrac{c}{a} = 3$, donc l’autre racine est $3$.

  **Étape 3 : tableau de signes.** Le coefficient de $t^2$ est $1 > 0$, donc le trinôme est négatif entre ses racines. On se limite à $\interff{0}{5}$, la durée du vol :

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  t & 0 & & 1 & & 3 & & 5 \\
  \hline
  t^2 - 4t + 3 & & + & 0 & - & 0 & + & \\
  \hline
  \end{array}
  $$

  **Conclusion.** La balle est à au moins $40$ m pour $t \in \interff{1}{3}$, c’est-à-dire pendant $3 - 1 = 2$ secondes.

  *Autre méthode, avec la forme canonique :*

  $$
  \begin{aligned}
  & -5(t - 2)^2 + 45 \geq 40 \\
  \iff\ & (t - 2)^2 \leq 1 \\
  \iff\ & -1 \leq t - 2 \leq 1 \\
  \iff\ & 1 \leq t \leq 3.
  \end{aligned}
  $$

  > **6. Démarche.** On résout $h(t) = 25$ : le terme constant disparaît, et on factorise par $t$.

  $$
  \begin{aligned}
  & h(t) = 25 \\
  \iff\ & -5t^2 + 20t + 25 = 25 \\
  \iff\ & -5t^2 + 20t = 0 \\
  \iff\ & -5t(t - 4) = 0 \\
  \iff\ & t = 0 \ \text{ ou }\ t = 4.
  \end{aligned}
  $$

  L’instant $t = 0$ est celui du lancer. La balle **repasse** donc à cette hauteur pour $t = 4$.

  **Conclusion.** La balle repasse à la hauteur du haut de la falaise au bout de $4$ secondes. C’est cohérent avec la symétrie de la parabole par rapport à la droite d’équation $t = 2$ : $0$ et $4$ sont symétriques par rapport à $2$.

  **À retenir.** La forme canonique donne directement l’extremum d’un trinôme et son instant. Une racine évidente et le produit des racines $\dfrac{c}{a}$ permettent de trouver l’autre racine sans discriminant. En divisant une inéquation par un nombre négatif, on change son sens.
---
