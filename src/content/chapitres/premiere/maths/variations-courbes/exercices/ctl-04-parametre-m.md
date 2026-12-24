---
titre: Variations selon un paramètre
type: controle
difficulte: Très difficile
duree_estimee: 40
chapitres_mobilises:
  - variations-courbes
  - derivation
  - second-degre
ordre: 4

enonce: |
  Pour tout réel $m$, on considère la fonction $f_m$ définie sur $\R$ par $f_m(x) = x^3 + mx$.

  1. Calculer $f_m'(x)$.
  2. Cas $m \geq 0$ : montrer que $f_m$ est croissante sur $\R$.
  3. Cas $m < 0$ : montrer que $f_m'(x)$ s’annule en deux valeurs $-\alpha$ et $\alpha$ que l’on exprimera en fonction de $m$, puis dresser le tableau de variations de $f_m$.
  4. On prend $m = -12$. Donner les extremums locaux de $f_{-12}$ puis résoudre $f_{-12}(x) = 0$. Combien de solutions obtient-on ?
  5. Pour quelle valeur de $m$ la courbe de $f_m$ admet-elle une tangente horizontale au point d’abscisse $1$ ? Que peut-on dire de $f_m$ en $x = 1$ pour cette valeur ?

indices:
  - |
    Piste générale : $f_m'(x) = 3x^2 + m$. Le signe dépend de $m$.
  - |
    Plus précis : pour $m < 0$, résous $3x^2 + m = 0$, soit $x^2 = -\dfrac{m}{3}$. Cette quantité est strictement positive.
  - |
    Pour la question 5, résous $f_m'(1) = 0$ puis étudie le signe de $f_m'$ pour cette valeur de $m$.

correction: |
  > **1. Démarche.** On dérive par rapport à $x$ ; $m$ est un nombre fixé, donc la dérivée de $mx$ est $m$.

  $f_m$ est dérivable sur $\R$ et

  $$
  f_m'(x) = 3x^2 + m.
  $$

  > **2. Démarche.** On montre que la dérivée est positive ou nulle pour tout réel $x$.

  Pour tout réel $x$, $3x^2 \geq 0$. Si de plus $m \geq 0$, la somme $3x^2 + m$ est positive ou nulle.

  **Conclusion.** $f_m'(x) \geq 0$ pour tout réel $x$ : $f_m$ est croissante sur $\R$.

  > **3. Démarche.** On résout $f_m'(x) = 0$. Comme $m < 0$, le nombre $-\dfrac{m}{3}$ est positif, donc il a une racine carrée.

  **Étape 1 : racines de la dérivée.**

  $$
  3x^2 + m = 0 \iff x^2 = -\frac{m}{3}.
  $$

  Comme $-\dfrac{m}{3} > 0$, il y a deux solutions, $-\alpha$ et $\alpha$, avec $\alpha = \sqrt{-\dfrac{m}{3}}$.

  **Étape 2 : signe.** $f_m'(x) = 3(x - \alpha)(x + \alpha)$, avec $3 > 0$ : la dérivée est positive à l’extérieur de $-\alpha$ et $\alpha$, négative entre eux.

  **Étape 3 : valeurs aux extremums.** Comme $\alpha^2 = -\dfrac{m}{3}$ :

  $$
  \begin{aligned}
  f_m(\alpha) &= \alpha^3 + m\alpha = \alpha(\alpha^2 + m) \\
  &= \alpha\left(-\frac{m}{3} + m\right) = \frac{2m\alpha}{3}.
  \end{aligned}
  $$

  De même, $f_m(-\alpha) = -\alpha^3 - m\alpha = -f_m(\alpha) = -\dfrac{2m\alpha}{3}$. Comme $m < 0$ et $\alpha > 0$, $f_m(\alpha)$ est négatif et $f_m(-\alpha)$ est positif.

  **Étape 4 : tableau.**

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -\alpha & & \alpha & & +\infty \\
  \hline
  f_m'(x) & & + & 0 & - & 0 & + & \\
  \hline
   & & & -\frac{2m\alpha}{3} & & & & \\
  f_m & & \nearrow & & \searrow & & \nearrow & \\
   & & & & & \frac{2m\alpha}{3} & & \\
  \hline
  \end{array}
  $$

  > **4. Démarche.** On remplace $m$ par $-12$ dans les résultats de la question 3. L’équation se résout en factorisant par $x$.

  **Étape 1 : extremums.** $\alpha = \sqrt{-\dfrac{-12}{3}} = \sqrt{4} = 2$. Avec $f_{-12}(x) = x^3 - 12x$ :

  $$
  \begin{aligned}
  f_{-12}(-2) &= -8 + 24 = 16 \\
  f_{-12}(2) &= 8 - 24 = -16
  \end{aligned}
  $$

  $f_{-12}$ admet un maximum local égal à $16$ en $-2$ et un minimum local égal à $-16$ en $2$.

  **Étape 2 : équation.**

  $$
  \begin{aligned}
  & x^3 - 12x = 0 \\
  \iff\ & x(x^2 - 12) = 0 \\
  \iff\ & x = 0 \ \text{ ou } \ x^2 = 12 \\
  \iff\ & x = 0 \ \text{ ou } \ x = -2\sqrt{3} \ \text{ ou } \ x = 2\sqrt{3}.
  \end{aligned}
  $$

  En effet, $\sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$.

  **Conclusion.** L’équation a **trois solutions** : $-2\sqrt{3}$, $0$ et $2\sqrt{3}$. C’est cohérent avec le tableau, car $0$ est compris entre $-16$ et $16$.

  > **5. Démarche.** La tangente est horizontale en $x = 1$ si et seulement si $f_m'(1) = 0$. Pour savoir s’il y a un extremum, on regarde si la dérivée change de signe en $1$.

  **Étape 1 : valeur de $m$.** $f_m'(1) = 3 \times 1^2 + m = 0 \iff m = -3$.

  **Étape 2 : comportement en $1$.** Pour $m = -3$, $f_{-3}'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$. En $x = 1$, cette dérivée passe de négative à positive.

  **Conclusion.** La tangente est horizontale pour $m = -3$. La fonction $f_{-3}$ admet alors un **minimum local** en $x = 1$, égal à $f_{-3}(1) = 1 - 3 = -2$.

  **À retenir.** Avec un paramètre, on sépare les cas selon le signe de $m$, car le nombre de racines de la dérivée en dépend. Une dérivée nulle ne suffit pas pour avoir un extremum : il faut aussi qu’elle **change de signe**.
---
