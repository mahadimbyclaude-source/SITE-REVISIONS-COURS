---
titre: Calculer π avec le hasard
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - sommes-variables-aleatoires
  - calcul-integral
ordre: 5

enonce: |
  **Partie A. Démonstration de l’inégalité de concentration**

  Soit $Y$ une variable aléatoire prenant les valeurs $y_1$, …, $y_r$ avec les probabilités $p_1$, …, $p_r$, d’espérance $\mu$ et de variance $V$, et soit $\delta > 0$.

  1. Justifier que $V \geq \displaystyle\sum_{|y_i - \mu| \geq \delta} p_i\,(y_i - \mu)^2$, la somme portant sur les indices $i$ tels que $|y_i - \mu| \geq \delta$. En déduire l’inégalité de Bienaymé-Tchebychev : $P\big(|Y - \mu| \geq \delta\big) \leq \dfrac{V}{\delta^2}$.
  2. Soit $M_n$ la moyenne d’un échantillon de taille $n$ de la loi de $Y$. En déduire que $P\big(|M_n - \mu| \geq \delta\big) \leq \dfrac{V}{n\,\delta^2}$.

  **Partie B. La méthode de Monte-Carlo**

  On choisit au hasard un point $(U\,;\,W)$ dans le carré $\interff{0}{1} \times \interff{0}{1}$ : la probabilité qu’il tombe dans une partie du carré est égale à l’aire de cette partie. On note $Q$ le quart de disque formé des points du carré tels que $x^2 + y^2 \leq 1$.

  3. Exprimer l’aire de $Q$ à l’aide d’une intégrale, puis justifier qu’elle vaut $\dfrac{\pi}{4}$.
  4. On répète $n$ fois, de façon indépendante, le tirage d’un point, et l’on note $F_n$ la fréquence des points tombés dans $Q$. Justifier que $E(4F_n) = \pi$ et $V(4F_n) = \dfrac{16\,p(1 - p)}{n}$, où $p = \dfrac{\pi}{4}$.
  5. Montrer que $V(4F_n) \leq \dfrac{4}{n}$, puis déterminer un nombre de points $n$ qui garantit $P\big(|4F_n - \pi| \geq 0,01\big) \leq 0,05$.
  6. Compléter la fonction Python suivante, qui renvoie une valeur approchée de $\pi$ obtenue avec $n$ points.
     ```python
     from random import random

     def estimation_pi(n):
         dedans = 0
         for i in range(n):
             u = random()
             w = random()
             if ...:
                 dedans = dedans + 1
         return ...
     ```
  7. Adapter la méthode pour obtenir une valeur approchée de $I = \displaystyle\int_0^1 \mathrm{e}^{-x^2}\,\mathrm{d}x$ (on rappelle que $0 \leq \mathrm{e}^{-x^2} \leq 1$ sur $\interff{0}{1}$). Combien de points suffisent pour que l’erreur soit inférieure à $0,01$ avec une probabilité d’au moins $0,95$ ?

indices:
  - |
    Question 1 : tous les termes de la somme définissant $V$ sont positifs ; dans les termes conservés, $(y_i - \mu)^2 \geq \delta^2$. Question 2 : $E(M_n) = \mu$ et $V(M_n) = \dfrac{V}{n}$. Question 3 : le quart de cercle est la courbe de $x \mapsto \sqrt{1 - x^2}$ sur $\interff{0}{1}$.
  - |
    Question 4 : $F_n$ est la moyenne de $n$ variables de Bernoulli indépendantes de paramètre $p$ (point dans $Q$ ou non). Question 5 : $p(1 - p) \leq \dfrac{1}{4}$. Question 7 : compte les points situés sous la courbe de $x \mapsto \mathrm{e}^{-x^2}$ ; la fréquence a pour espérance $I$.

correction: |
  > **1. Démarche.** On minore la somme qui définit la variance en ne gardant que certains termes (tous positifs), puis on minore chacun d’eux par $\delta^2$.

  **Étape 1 : supprimer des termes.** $V = \displaystyle\sum_{i=1}^{r} p_i(y_i - \mu)^2$ est une somme de termes positifs. Si l’on supprime les termes tels que $|y_i - \mu| < \delta$, la somme diminue (ou reste égale) :

  $$
  V \geq \sum_{|y_i - \mu| \geq \delta} p_i\,(y_i - \mu)^2.
  $$

  **Étape 2 : minorer les termes restants.** Pour ces indices, $|y_i - \mu| \geq \delta$, donc $(y_i - \mu)^2 \geq \delta^2$ :

  $$
  \begin{aligned}
  V &\geq \sum_{|y_i - \mu| \geq \delta} p_i\,\delta^2 \\
  &\geq \delta^2 \sum_{|y_i - \mu| \geq \delta} p_i \\
  &\geq \delta^2\,P\big(|Y - \mu| \geq \delta\big).
  \end{aligned}
  $$

  La dernière somme est bien la probabilité que $Y$ s’écarte de $\mu$ d’au moins $\delta$.

  **Conclusion.** On divise par $\delta^2 > 0$ : $P\big(|Y - \mu| \geq \delta\big) \leq \dfrac{V}{\delta^2}$.

  > **2. Démarche.** On applique la question 1 à la variable $M_n$ (qui prend un nombre fini de valeurs), d’espérance $\mu$ et de variance $\dfrac{V}{n}$.

  **Étape 1 : espérance et variance de $M_n$.** C’est la moyenne d’un échantillon de taille $n$ : $E(M_n) = \mu$ et $V(M_n) = \dfrac{V}{n}$.

  **Étape 2 : application de la question 1 à $M_n$.** Cette variable prend un nombre fini de valeurs :

  $$
  P\big(|M_n - \mu| \geq \delta\big) \leq \frac{V(M_n)}{\delta^2} = \frac{V}{n\,\delta^2}.
  $$

  > **3. Démarche.** $Q$ est le domaine sous la courbe de $x \mapsto \sqrt{1 - x^2}$ entre $0$ et $1$ ; on reconnaît un quart de disque de rayon $1$.

  **Étape 1 : intégrale.** Dans le carré, $y \geq 0$, donc $x^2 + y^2 \leq 1 \iff y \leq \sqrt{1 - x^2}$. $Q$ est le domaine sous la courbe de $x \mapsto \sqrt{1 - x^2}$ entre $0$ et $1$ :

  $$
  \mathrm{Aire}(Q) = \int_0^1 \sqrt{1 - x^2}\,\mathrm{d}x.
  $$

  **Étape 2 : figure.** $y = \sqrt{1 - x^2}$ équivaut à $x^2 + y^2 = 1$ avec $y \geq 0$ : la courbe est un quart de cercle de rayon $1$, et $Q$ est un quart de disque.

  **Conclusion.** $\mathrm{Aire}(Q) = \dfrac{\pi \times 1^2}{4} = \dfrac{\pi}{4}$.

  > **4. Démarche.** Chaque tirage donne une variable de Bernoulli de paramètre $p = \mathrm{Aire}(Q)$ ; $F_n$ est la moyenne de l’échantillon, et $4F_n$ une transformation linéaire.

  **Étape 1 : variables de Bernoulli.** On note $X_i = 1$ si le $i$-ème point est dans $Q$, et $0$ sinon. $P(X_i = 1) = \mathrm{Aire}(Q) = \dfrac{\pi}{4} = p$, et les $X_i$ sont indépendantes.

  **Étape 2 : fréquence.** $F_n$ est la moyenne de cet échantillon : $E(F_n) = p$ et $V(F_n) = \dfrac{p(1 - p)}{n}$.

  **Étape 3 : multiplication par $4$.**

  $$
  \begin{aligned}
  E(4F_n) &= 4p = 4 \times \frac{\pi}{4} = \pi \\
  V(4F_n) &= 4^2\,V(F_n) = \frac{16\,p(1 - p)}{n}
  \end{aligned}
  $$

  > **5. Démarche.** On majore $p(1 - p)$ par $\dfrac{1}{4}$, puis on applique Bienaymé-Tchebychev à $4F_n$ avec $\delta = 0{,}01$.

  **Étape 1 : majoration de la variance.** $p(1 - p) \leq \dfrac{1}{4}$, donc $V(4F_n) \leq \dfrac{16}{4n} = \dfrac{4}{n}$.

  **Étape 2 : Bienaymé-Tchebychev avec $\delta = 0{,}01$.**

  $$
  \begin{aligned}
  P\big(|4F_n - \pi| \geq 0{,}01\big) &\leq \frac{4}{n \times 0{,}0001} \\
  &\leq \frac{40\,000}{n}.
  \end{aligned}
  $$

  **Étape 3 : nombre de points.**

  $$
  \begin{aligned}
  \frac{40\,000}{n} \leq 0{,}05 &\iff n \geq \frac{40\,000}{0{,}05} \\
  &\iff n \geq 800\,000.
  \end{aligned}
  $$

  **Conclusion.** Avec $800\,000$ points, l’erreur est inférieure à $0{,}01$ avec une probabilité d’au moins $0{,}95$.

  > **6. Démarche.** Le point est dans $Q$ si $u^2 + w^2 \leq 1$ ; la fonction renvoie $4$ fois la fréquence.

  ```python
  def estimation_pi(n):
      dedans = 0
      for i in range(n):
          u = random()
          w = random()
          if u**2 + w**2 <= 1:
              dedans = dedans + 1
      return 4 * dedans / n
  ```

  > **7. Démarche.** Même idée : la courbe de $f : x \mapsto \mathrm{e}^{-x^2}$ reste dans le carré, et l’aire sous la courbe vaut $I$. La fréquence des points sous la courbe a pour espérance $I$ et pour variance $\dfrac{I(1 - I)}{n} \leq \dfrac{1}{4n}$.

  **Étape 1 : méthode.** Comme $0 \leq \mathrm{e}^{-x^2} \leq 1$ sur $\interff{0}{1}$, la courbe reste dans le carré, et l’aire sous la courbe est $I$. On tire $n$ points $(u\,;\,w)$ au hasard et on compte ceux qui vérifient $w \leq \mathrm{e}^{-u^2}$. Leur fréquence $G_n$ est une valeur approchée de $I$.

  **Étape 2 : espérance et variance.** $E(G_n) = I$ et $V(G_n) = \dfrac{I(1 - I)}{n} \leq \dfrac{1}{4n}$.

  **Étape 3 : nombre de points.**

  $$
  \begin{aligned}
  P\big(|G_n - I| \geq 0{,}01\big) &\leq \frac{1}{4n \times 0{,}0001} \\
  &\leq \frac{2\,500}{n}.
  \end{aligned}
  $$

  Il suffit que $\dfrac{2\,500}{n} \leq 0{,}05$, c’est-à-dire $n \geq 50\,000$.

  **Conclusion.** $50\,000$ points suffisent. (On obtient environ $0{,}747$ ; on avait montré dans le chapitre sur le calcul intégral que $\dfrac{2}{3} \leq I \leq 1$.)

  **À retenir.** La méthode de Monte-Carlo estime une aire, donc une intégrale, par la fréquence de points aléatoires qui tombent dans le domaine. La loi des grands nombres justifie la méthode, et l’inégalité de concentration indique combien de points utiliser pour une précision donnée.
---
