---
titre: Mesurer les inégalités de revenus
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - calcul-integral
  - derivation-convexite
  - Fonction exponentielle (Première)
ordre: 3

enonce: |
  Pour décrire la répartition des revenus dans un pays, les économistes utilisent une **courbe de Lorenz** : c’est la courbe d’une fonction $L$ définie sur $\interff{0}{1}$, où $L(x)$ est la part du revenu total perçue par la fraction $x$ des habitants les plus modestes. Par exemple, $L(0,5) = 0,2$ signifie que la moitié la plus modeste de la population perçoit $20$ % du revenu total.

  Une telle fonction vérifie $L(0) = 0$, $L(1) = 1$, elle est croissante et convexe sur $\interff{0}{1}$, et $L(x) \leq x$ pour tout $x \in \interff{0}{1}$.

  On mesure les inégalités par le **coefficient de Gini** :

  $$
  G = 2\int_0^1 \big(x - L(x)\big)\,\mathrm{d}x.
  $$

  1. Que vaut $G$ si $L(x) = x$ pour tout $x$ ? Interpréter cette situation.
  2. Interpréter graphiquement le nombre $\dfrac{G}{2}$, puis justifier que $0 \leq G \leq 1$.
  3. Dans un pays A, on modélise la courbe de Lorenz par $L_A(x) = x^2$.
     1. Quelle part du revenu total perçoit la moitié la plus modeste de la population ?
     2. Calculer le coefficient de Gini $G_A$.
  4. Dans un pays B, on la modélise par $L_B(x) = \dfrac{\mathrm{e}^x - 1}{\mathrm{e} - 1}$.
     1. Vérifier que $L_B(0) = 0$, $L_B(1) = 1$, et que $L_B$ est croissante et convexe sur $\interff{0}{1}$.
     2. En utilisant la convexité, justifier que $L_B(x) \leq x$ pour tout $x \in \interff{0}{1}$.
     3. Calculer le coefficient de Gini $G_B$ ; en donner une valeur approchée à $0,001$ près.
  5. Lequel des deux pays a la répartition des revenus la plus égalitaire ? Justifier de deux façons.

indices:
  - |
    $\displaystyle\int_0^1 \big(x - L(x)\big)\,\mathrm{d}x$ est l’aire entre la droite d’équation $y = x$ et la courbe de Lorenz. Cette aire est contenue dans le triangle de sommets $(0\,;\,0)$, $(1\,;\,0)$ et $(1\,;\,1)$.
  - |
    Pour 4.b : la courbe d’une fonction convexe est au-dessous de ses cordes ; la corde entre les points d’abscisses $0$ et $1$ est le segment de la droite d’équation $y = x$. Pour 4.c, une primitive de $\mathrm{e}^x - 1$ est $\mathrm{e}^x - x$.

correction: |
  > **1. Démarche.** On remplace $L(x)$ par $x$ dans la formule.

  **Étape 1 : calcul.** Si $L(x) = x$, alors $x - L(x) = 0$ pour tout $x$ : on intègre la fonction nulle, donc $G = 0$.

  **Étape 2 : interprétation.** Chaque fraction $x$ de la population perçoit exactement la même fraction $x$ du revenu : par exemple, la moitié des habitants perçoit la moitié du revenu.

  **Conclusion.** $G = 0$ correspond à l’égalité parfaite : tout le monde a le même revenu.

  > **2. Démarche.** Comme $L(x) \leq x$, la fonction $x - L(x)$ est positive : son intégrale est l’aire entre la droite $y = x$ et la courbe de Lorenz. On compare cette aire à celle d’un triangle qui la contient.

  **Étape 1 : interprétation.** $L(x) \leq x$ sur $\interff{0}{1}$. Donc $\dfrac{G}{2} = \displaystyle\int_0^1 \big(x - L(x)\big)\,\mathrm{d}x$ est l’aire du domaine compris entre la droite d’équation $y = x$ et la courbe de Lorenz.

  **Étape 2 : minoration.** C’est une aire, donc $\dfrac{G}{2} \geq 0$.

  **Étape 3 : majoration.** $L$ est croissante, donc $L(x) \geq L(0) = 0$ : la courbe est au-dessus de l’axe des abscisses. Le domaine est contenu dans le triangle de sommets $(0\,;\,0)$, $(1\,;\,0)$ et $(1\,;\,1)$, d’aire $\dfrac{1 \times 1}{2} = \dfrac{1}{2}$.

  **Conclusion.** $0 \leq \dfrac{G}{2} \leq \dfrac{1}{2}$, donc $0 \leq G \leq 1$.

  > **3. Démarche.** On calcule $L_A(0{,}5)$, puis l’intégrale avec une primitive.

  **3.a.** $L_A(0{,}5) = 0{,}5^2 = 0{,}25$. La moitié la plus modeste perçoit $25$ % du revenu total.

  **3.b.** On intègre $x - x^2$, puis on multiplie par $2$ :

  $$
  \begin{aligned}
  G_A &= 2\int_0^1 \left(x - x^2\right)\mathrm{d}x \\
  &= 2\left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 \\
  &= 2\left(\frac{1}{2} - \frac{1}{3}\right) \\
  &= 2 \times \frac{1}{6} = \frac{1}{3}.
  \end{aligned}
  $$

  **Conclusion.** $G_A = \dfrac{1}{3} \approx 0{,}333$.

  > **4.a. Démarche.** On calcule les valeurs aux bornes, puis les dérivées première et seconde : leur signe donne la croissance et la convexité.

  **Étape 1 : valeurs aux bornes.**

  $$
  \begin{aligned}
  L_B(0) &= \frac{\mathrm{e}^0 - 1}{\mathrm{e} - 1} = \frac{0}{\mathrm{e} - 1} = 0 \\
  L_B(1) &= \frac{\mathrm{e} - 1}{\mathrm{e} - 1} = 1
  \end{aligned}
  $$

  **Étape 2 : croissance.** $\dfrac{1}{\mathrm{e} - 1}$ est une constante, positive car $\mathrm{e} > 1$. Donc $L_B'(x) = \dfrac{\mathrm{e}^x}{\mathrm{e} - 1} > 0$.

  **Étape 3 : convexité.** On dérive encore : $L_B''(x) = \dfrac{\mathrm{e}^x}{\mathrm{e} - 1} > 0$.

  **Conclusion.** $L_B(0) = 0$, $L_B(1) = 1$, et $L_B$ est croissante et convexe sur $\interff{0}{1}$.

  > **4.b. Démarche.** Une fonction convexe a sa courbe au-dessous de ses cordes. On écrit la corde entre les points d’abscisses $0$ et $1$.

  **Étape 1 : la corde.** Les points de la courbe d’abscisses $0$ et $1$ sont $(0\,;\,0)$ et $(1\,;\,1)$. La droite qui les joint a pour équation $y = x$.

  **Étape 2 : convexité.** $L_B$ est convexe, donc sur $\interff{0}{1}$ sa courbe est au-dessous de cette corde.

  **Conclusion.** Pour tout $x \in \interff{0}{1}$, $L_B(x) \leq x$.

  > **4.c. Démarche.** Linéarité : on sépare $\displaystyle\int_0^1 x\,\mathrm{d}x$ et $\displaystyle\int_0^1 L_B(x)\,\mathrm{d}x$, puis on sort la constante $\dfrac{1}{\mathrm{e} - 1}$.

  **Étape 1 : intégrale de $L_B$.**

  $$
  \begin{aligned}
  \int_0^1 L_B(x)\,\mathrm{d}x &= \frac{1}{\mathrm{e} - 1}\int_0^1 \left(\mathrm{e}^x - 1\right)\mathrm{d}x \\
  &= \frac{1}{\mathrm{e} - 1}\Big[\mathrm{e}^x - x\Big]_0^1 \\
  &= \frac{(\mathrm{e} - 1) - (1 - 0)}{\mathrm{e} - 1} \\
  &= \frac{\mathrm{e} - 2}{\mathrm{e} - 1}.
  \end{aligned}
  $$

  **Étape 2 : coefficient de Gini.** Comme $\displaystyle\int_0^1 x\,\mathrm{d}x = \dfrac{1}{2}$ :

  $$
  \begin{aligned}
  G_B &= 2\left(\frac{1}{2} - \frac{\mathrm{e} - 2}{\mathrm{e} - 1}\right) \\
  &= 1 - \frac{2(\mathrm{e} - 2)}{\mathrm{e} - 1} \\
  &= \frac{\mathrm{e} - 1 - 2\mathrm{e} + 4}{\mathrm{e} - 1} \\
  &= \frac{3 - \mathrm{e}}{\mathrm{e} - 1}.
  \end{aligned}
  $$

  **Conclusion.** $G_B = \dfrac{3 - \mathrm{e}}{\mathrm{e} - 1} \approx 0{,}164$.

  > **5. Démarche.** Plus la courbe de Lorenz est proche de la droite $y = x$, plus la répartition est égalitaire : on compare les coefficients de Gini, puis une valeur de $L$.

  **Premier argument : les coefficients de Gini.** $G_B \approx 0{,}164$ est inférieur à $G_A \approx 0{,}333$ : la courbe du pays B est plus proche de la droite d’égalité parfaite.

  **Second argument : la moitié la plus modeste.**

  $$
  L_B(0{,}5) = \frac{\mathrm{e}^{0{,}5} - 1}{\mathrm{e} - 1} \approx 0{,}378.
  $$

  Elle perçoit environ $37{,}8$ % du revenu dans le pays B, contre $25$ % dans le pays A.

  **Conclusion.** Le pays B a la répartition la plus égalitaire.

  **À retenir.** Une intégrale de la forme $\displaystyle\int_a^b \big(g(x) - f(x)\big)\,\mathrm{d}x$, avec $f \leq g$, est l’aire entre deux courbes : ici, elle mesure l’écart entre une répartition réelle et l’égalité parfaite. La convexité donne la position de la courbe par rapport à ses cordes.
---
