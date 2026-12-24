---
titre: Ce que la convexité impose à une fonction
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - derivation-convexite
  - limites-fonctions
  - Dérivation (Première)
ordre: 1
enonce: |
  Dans tout l’exercice, les fonctions considérées sont deux fois dérivables sur l’intervalle indiqué.

  **Partie A. Une fonction convexe sur $\R$ ne reste pas sous un plafond**

  Soit $f$ une fonction convexe sur $\R$.

  1. On suppose qu’il existe un réel $a$ tel que $f'(a) > 0$. Montrer que $\lim\limits_{x \to +\infty} f(x) = +\infty$.
  2. On suppose qu’il existe un réel $a$ tel que $f'(a) < 0$. Montrer que $\lim\limits_{x \to -\infty} f(x) = +\infty$.
  3. On suppose que $f$ est majorée sur $\R$ : il existe un réel $M$ tel que $f(x) \leq M$ pour tout réel $x$. Montrer que $f$ est constante.
  4. On suppose maintenant que $\lim\limits_{x \to +\infty} f(x) = 0$. Montrer que $f$ est décroissante et positive sur $\R$. Donner un exemple d’une telle fonction qui n’est pas constante.
  5. Le résultat de la question 3 reste-t-il vrai pour une fonction convexe et majorée sur $\interfo{0}{+\infty}$ seulement ? Justifier, et dire quelle étape du raisonnement ne fonctionne plus.

  **Partie B. Les cordes issues de l’origine**

  Soit $f$ une fonction convexe sur $\interfo{0}{+\infty}$ telle que $f(0) = 0$. Pour $x > 0$, on note $M$ le point de sa courbe d’abscisse $x$, et on pose $\varphi(x) = \dfrac{f(x)}{x}$.

  6. Soit $g$ la fonction définie sur $\interfo{0}{+\infty}$ par $g(x) = x f'(x) - f(x)$. Calculer $g'(x)$, puis en déduire que $g(x) \geq 0$ pour tout $x \geq 0$.
  7. Montrer que $\varphi$ est croissante sur $\interoo{0}{+\infty}$. Que représente $\varphi(x)$ pour la droite $(OM)$ ?
  8. En déduire que, pour tous réels $a > 0$ et $b > 0$ : $f(a) + f(b) \leq f(a + b)$.
  9. Deux applications.
     1. Montrer que, pour tous réels $a \geq 0$ et $b \geq 0$ : $\sqrt{1 + a^2} + \sqrt{1 + b^2} \leq 1 + \sqrt{1 + (a + b)^2}$.
     2. Énoncer le résultat analogue à la question 8 pour une fonction concave sur $\interfo{0}{+\infty}$ qui s’annule en $0$, en indiquant ce qui change dans la démonstration. En déduire que, pour tous réels $a \geq 0$ et $b \geq 0$ : $\dfrac{a + b}{1 + a + b} \leq \dfrac{a}{1 + a} + \dfrac{b}{1 + b}$.
indices:
  - |
    Piste générale : la courbe d’une fonction convexe est au-dessus de **chacune** de ses tangentes, et une tangente de pente non nulle part vers $+\infty$ d’un côté. Dans la partie B, le signe de $g$ donne le signe de $\varphi'$.
  - |
    Plus précis : en 1, écris $f(x) \geq f(a) + f'(a)(x - a)$ et utilise un théorème de comparaison. En 3, montre que $f'(a) = 0$ pour tout réel $a$. En 6, on trouve $g'(x) = x f''(x)$. En 8, écris $f(a) = a\,\varphi(a)$ et compare $\varphi(a)$ à $\varphi(a + b)$. En 9.a, applique la question 8 à $f(x) = \sqrt{1 + x^2} - 1$.
correction: |
  > **1. Démarche.** La courbe d’une fonction convexe est au-dessus de ses tangentes. La tangente en $a$ est une droite de pente $f'(a) > 0$, qui monte vers $+\infty$ : la courbe, au-dessus d’elle, est entraînée aussi.

  Comme $f$ est convexe sur $\R$, sa courbe est au-dessus de sa tangente au point d’abscisse $a$ : pour tout réel $x$,

  $$
  f(x) \geq f(a) + f'(a)(x - a).
  $$

  Le membre de droite est une fonction affine de coefficient directeur $f'(a) > 0$ : il tend vers $+\infty$ quand $x$ tend vers $+\infty$. D’après le théorème de comparaison, $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  > **2. Démarche.** Même idée de l’autre côté : une pente strictement négative fait monter la tangente vers $+\infty$ quand $x$ tend vers $-\infty$.

  L’inégalité $f(x) \geq f(a) + f'(a)(x - a)$ reste vraie pour tout réel $x$. Comme $f'(a) < 0$ et que $x - a$ tend vers $-\infty$, le produit $f'(a)(x - a)$ tend vers $+\infty$ quand $x$ tend vers $-\infty$. Par comparaison, $\lim\limits_{x \to -\infty} f(x) = +\infty$.

  > **3. Démarche.** On montre que $f'$ est nulle partout : si $f'(a)$ n’était pas nul, l’une des deux questions précédentes ferait dépasser le plafond $M$.

  Soit $a$ un réel. Si $f'(a) > 0$, la question 1 donne $\lim\limits_{x \to +\infty} f(x) = +\infty$ : il existe alors des réels $x$ tels que $f(x) > M$, ce qui contredit l’hypothèse. Si $f'(a) < 0$, la question 2 donne la même contradiction en $-\infty$. Donc $f'(a) = 0$.

  Ceci vaut pour tout réel $a$ : la dérivée de $f$ est nulle sur l’intervalle $\R$, donc $f$ est constante.

  > **4. Démarche.** On reprend l’argument de la question 3, mais seulement du côté de $+\infty$ : il interdit les pentes strictement positives. La positivité vient ensuite d’un raisonnement par l’absurde sur la limite.

  **Étape 1 : $f$ est décroissante.** Si l’on avait $f'(a) > 0$ pour un réel $a$, la question 1 donnerait $\lim\limits_{x \to +\infty} f(x) = +\infty$, et non $0$. Donc $f'(x) \leq 0$ pour tout réel $x$ : $f$ est décroissante sur $\R$.

  **Étape 2 : $f$ est positive.** On suppose, par l’absurde, qu’il existe un réel $x_0$ tel que $f(x_0) < 0$. Comme $f$ est décroissante, pour tout $x \geq x_0$, $f(x) \leq f(x_0)$. Quand $x$ tend vers $+\infty$, on obtient par passage à la limite $0 \leq f(x_0)$ : c’est absurde. Donc $f(x) \geq 0$ pour tout réel $x$.

  **Étape 3 : un exemple.** Soit $f(x) = \mathrm{e}^{-x}$.

  - $f''(x) = \mathrm{e}^{-x} > 0$, donc $f$ est convexe sur $\R$.
  - $\lim\limits_{x \to +\infty} \mathrm{e}^{-x} = 0$.
  - $f$ est bien décroissante et positive, sans être constante.

  **Conclusion.** $f$ est décroissante et positive sur $\R$, et elle n’est pas forcément constante.

  *Remarque :* l’exemple n’est pas majoré. Il tend vers $+\infty$ en $-\infty$, comme le prévoit la question 2, puisque $f'(0) = -1 < 0$.

  > **5. Démarche.** On cherche un contre-exemple : sur $\interfo{0}{+\infty}$, il n’y a plus de « côté $-\infty$ » où une pente négative ferait exploser la fonction.

  **Étape 1 : un contre-exemple.** Non. La fonction $x \mapsto \mathrm{e}^{-x}$ est convexe sur $\interfo{0}{+\infty}$ et majorée par $1$, puisqu’elle est décroissante et vaut $1$ en $0$. Pourtant, elle n’est pas constante.

  **Étape 2 : quel argument ne fonctionne plus ?** L’argument de la question 1 fonctionne encore : une pente strictement positive est toujours interdite. Mais celui de la question 2 utilise la limite en $-\infty$, qui n’a plus de sens sur $\interfo{0}{+\infty}$ : les pentes négatives restent possibles. On peut seulement affirmer qu’une fonction convexe et majorée sur $\interfo{0}{+\infty}$ est décroissante.

  > **6. Démarche.** On dérive le produit $x f'(x)$ : le terme $f'(x)$ se simplifie, et il reste un produit de deux facteurs positifs.

  $$
  \begin{aligned}
  g'(x) &= 1 \times f'(x) + x f''(x) - f'(x) \\
  &= x f''(x).
  \end{aligned}
  $$

  Comme $f$ est convexe, $f''(x) \geq 0$, et $x \geq 0$ : donc $g'(x) \geq 0$. La fonction $g$ est croissante sur $\interfo{0}{+\infty}$, et $g(0) = 0 \times f'(0) - f(0) = 0$. Donc $g(x) \geq g(0) = 0$ pour tout $x \geq 0$.

  > **7. Démarche.** On dérive le quotient $\varphi$ : son numérateur est exactement $g$.

  Pour $x > 0$ :

  $$
  \varphi'(x) = \frac{x f'(x) - f(x)}{x^2} = \frac{g(x)}{x^2} \geq 0.
  $$

  Donc $\varphi$ est croissante sur $\interoo{0}{+\infty}$.

  La droite $(OM)$ passe par $O(0\,;\,0)$ et $M\big(x\,;\,f(x)\big)$ : son coefficient directeur est $\dfrac{f(x) - 0}{x - 0} = \varphi(x)$. Comme $f(0) = 0$, l’origine est sur la courbe, et $[OM]$ est une corde. Quand $M$ avance sur la courbe, cette corde devient de plus en plus pentue.

  > **8. Démarche.** On écrit $f(a)$ et $f(b)$ à l’aide de $\varphi$, puis on remplace $\varphi(a)$ et $\varphi(b)$ par la valeur plus grande $\varphi(a + b)$.

  Soit $a > 0$ et $b > 0$. On a $a < a + b$ et $b < a + b$, et $\varphi$ est croissante, donc $\varphi(a) \leq \varphi(a + b)$ et $\varphi(b) \leq \varphi(a + b)$. Comme $a > 0$ et $b > 0$ :

  $$
  \begin{aligned}
  f(a) + f(b) &= a\,\varphi(a) + b\,\varphi(b) \\
  &\leq a\,\varphi(a + b) + b\,\varphi(a + b) \\
  &= (a + b)\,\varphi(a + b) \\
  &= f(a + b).
  \end{aligned}
  $$

  > **9.a. Démarche.** On cherche une fonction convexe et nulle en $0$ qui fait apparaître les racines : on retire $1$ à $\sqrt{1 + x^2}$ pour qu’elle s’annule en $0$.

  **Étape 1 : une fonction convexe nulle en $0$.** Soit $f(x) = \sqrt{1 + x^2} - 1$ sur $\interfo{0}{+\infty}$. On a $f(0) = 0$ et, avec la dérivée de $\sqrt{u}$, $f'(x) = \dfrac{2x}{2\sqrt{1 + x^2}} = \dfrac{x}{\sqrt{1 + x^2}}$. On dérive ce quotient :

  $$
  \begin{aligned}
  f''(x) &= \frac{\sqrt{1 + x^2} - x \times \dfrac{x}{\sqrt{1 + x^2}}}{1 + x^2} \\
  &= \frac{(1 + x^2) - x^2}{(1 + x^2)\sqrt{1 + x^2}} \\
  &= \frac{1}{(1 + x^2)\sqrt{1 + x^2}} > 0.
  \end{aligned}
  $$

  La dérivée seconde est positive, donc $f$ est convexe.

  **Étape 2 : utiliser la question 8.** Pour $a > 0$ et $b > 0$, la question 8 donne :

  $$
  \left(\sqrt{1 + a^2} - 1\right) + \left(\sqrt{1 + b^2} - 1\right) \leq \sqrt{1 + (a + b)^2} - 1,
  $$

  On ajoute $2$ aux deux membres : c’est l’inégalité demandée.

  **Étape 3 : cas où $a = 0$ ou $b = 0$.** Les deux membres sont égaux : l’inégalité reste vraie.

  **Conclusion.** Pour tous réels positifs $a$ et $b$, $\sqrt{1 + a^2} + \sqrt{1 + b^2} \leq 1 + \sqrt{1 + (a + b)^2}$.

  > **9.b. Démarche.** Pour une fonction concave, $f'' \leq 0$ : toutes les inégalités de la partie B changent de sens.

  **Étape 1 : adapter la question 8.** Si $f$ est concave sur $\interfo{0}{+\infty}$ avec $f(0) = 0$, alors $g'(x) = x f''(x) \leq 0$, donc $g(x) \leq g(0) = 0$, donc $\varphi$ est décroissante. La question 8 devient : $f(a + b) \leq f(a) + f(b)$ pour tous réels $a > 0$ et $b > 0$.

  **Étape 2 : une fonction concave nulle en $0$.** Soit $f(x) = \dfrac{x}{1 + x} = 1 - \dfrac{1}{1 + x}$ sur $\interfo{0}{+\infty}$. On a $f(0) = 0$, $f'(x) = \dfrac{1}{(1 + x)^2}$ et $f''(x) = -\dfrac{2}{(1 + x)^3} < 0$ : $f$ est concave. Donc, pour $a > 0$ et $b > 0$ :

  $$
  \frac{a + b}{1 + a + b} \leq \frac{a}{1 + a} + \frac{b}{1 + b}.
  $$

  Si $a = 0$ ou $b = 0$, c’est une égalité.

  **À retenir.** La convexité est une contrainte globale très forte : la courbe est au-dessus de **chacune** de ses tangentes, donc une seule pente non nulle suffit à envoyer la fonction vers $+\infty$ d’un côté. Pour comparer $f(a) + f(b)$ et $f(a + b)$, on étudie la pente $\dfrac{f(x)}{x}$ des cordes issues de l’origine ; l’étude de son numérateur $x f'(x) - f(x)$ est une technique à retenir.
---
