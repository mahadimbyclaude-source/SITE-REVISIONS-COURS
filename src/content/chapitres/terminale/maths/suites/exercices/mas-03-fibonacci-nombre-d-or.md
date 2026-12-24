---
titre: Le nombre d’or caché dans la suite de Fibonacci
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - suites
  - Second degré (Première)
ordre: 3
enonce: |
  La suite de Fibonacci $(F_n)$ est définie par $F_0 = 0$, $F_1 = 1$ et, pour tout entier naturel $n$, $F_{n+2} = F_{n+1} + F_n$. On note $\varphi = \dfrac{1 + \sqrt{5}}{2}$ le **nombre d’or** ($\varphi \approx 1{,}618$).

  **Partie A. Le nombre d’or**

  1. Montrer que $\varphi$ est l’unique solution strictement positive de l’équation $x^2 = x + 1$. En déduire que $\varphi = 1 + \dfrac{1}{\varphi}$ et que $\dfrac{1}{\varphi} = \varphi - 1$.

  **Partie B. Une récurrence sur deux termes**

  2. Pour tout entier $n \geq 1$, on note $P(n)$ la propriété : « $F_n \geq \varphi^{n-2}$ et $F_{n+1} \geq \varphi^{n-1}$ ».
     1. Montrer par récurrence que $P(n)$ est vraie pour tout entier $n \geq 1$.
     2. Pourquoi ne pourrait-on pas faire l’hérédité avec la seule propriété « $F_n \geq \varphi^{n-2}$ » ?
  3. En déduire que $F_n \geq 1$ pour tout entier $n \geq 1$, puis la limite de la suite $(F_n)$.

  **Partie C. Le quotient de deux termes consécutifs**

  Pour tout entier $n \geq 1$, on pose $r_n = \dfrac{F_{n+1}}{F_n}$.

  4. Calculer $r_1, r_2, \ldots, r_6$. Montrer que, pour tout entier $n \geq 1$, $r_{n+1} = 1 + \dfrac{1}{r_n}$.
  5. Montrer par récurrence que $1 \leq r_n \leq 2$ pour tout entier $n \geq 1$.
  6. On a donc $r_{n+1} = f(r_n)$, avec $f(x) = 1 + \dfrac{1}{x}$ sur $\interoo{0}{+\infty}$. Expliquer pourquoi la méthode du cours (montrer que la suite est monotone et bornée) ne fonctionne pas ici.
  7. Montrer que, pour tout entier $n \geq 1$, $r_{n+1} - \varphi = \dfrac{\varphi - r_n}{\varphi\,r_n}$. En déduire que :
     - $\lvert r_{n+1} - \varphi \rvert \leq \dfrac{1}{\varphi}\lvert r_n - \varphi \rvert$ ;
     - $r_{n+1} - \varphi$ et $r_n - \varphi$ sont de signes contraires (quand ils ne sont pas nuls).
  8. Montrer que $\lvert r_n - \varphi \rvert \leq \left(\dfrac{1}{\varphi}\right)^n$ pour tout entier $n \geq 1$, puis que la suite $(r_n)$ converge vers $\varphi$.
  9. À l’aide de la calculatrice, déterminer un rang à partir duquel la question 8 garantit que $r_n$ est une valeur approchée de $\varphi$ à $10^{-6}$ près.
indices:
  - |
    Piste générale : pour calculer $F_{n+2}$, il faut connaître **deux** termes, $F_{n+1}$ et $F_n$ : c’est pourquoi la propriété porte sur deux termes consécutifs. Dans l’hérédité, factorise $\varphi^{n-1} + \varphi^{n-2}$ par $\varphi^{n-2}$ et utilise $\varphi + 1 = \varphi^2$.
  - |
    Plus précis : pour 7, écris $\varphi = 1 + \dfrac{1}{\varphi}$, soustrais membre à membre avec $r_{n+1} = 1 + \dfrac{1}{r_n}$, puis réduis au même dénominateur ; utilise ensuite $r_n \geq 1$. Pour 8, l’initialisation repose sur $\lvert r_1 - \varphi \rvert = \varphi - 1 = \dfrac{1}{\varphi}$.
correction: |
  > **1. Démarche.** On résout l’équation du second degré, puis on divise l’égalité $\varphi^2 = \varphi + 1$ par $\varphi$.

  **Étape 1 : équation du second degré.** $x^2 = x + 1 \iff x^2 - x - 1 = 0$. Son discriminant est

  $$
  \Delta = (-1)^2 - 4 \times 1 \times (-1) = 5,
  $$

  donc ses racines sont

  $$
  \frac{1 - \sqrt{5}}{2} < 0
  \qquad\text{et}\qquad
  \frac{1 + \sqrt{5}}{2} = \varphi > 0.
  $$

  $\varphi$ est l’unique solution strictement positive.

  **Étape 2 : inverse de $\varphi$.** On a $\varphi^2 = \varphi + 1$ et $\varphi \neq 0$. On divise par $\varphi$ :

  $$
  \varphi = 1 + \frac{1}{\varphi},
  \qquad\text{donc}\qquad
  \frac{1}{\varphi} = \varphi - 1.
  $$

  > **2.a. Démarche.** On initialise avec $F_1$ et $F_2$, puis on démontre l’inégalité sur $F_{n+2}$ en additionnant les deux inégalités de l’hypothèse.

  **Initialisation.** $F_1 = 1$ et $F_2 = 1$. Comme $\varphi > 1$, $\varphi^{-1} < 1$, donc $F_1 \geq \varphi^{-1}$ ; et $F_2 = 1 = \varphi^0$. $P(1)$ est vraie.

  **Hérédité.** Soit $n \geq 1$ tel que $F_n \geq \varphi^{n-2}$ et $F_{n+1} \geq \varphi^{n-1}$. La première partie de $P(n + 1)$, $F_{n+1} \geq \varphi^{n-1}$, fait partie de l’hypothèse. Pour la seconde :

  $$
  \begin{aligned}
  F_{n+2} &= F_{n+1} + F_n \geq \varphi^{n-1} + \varphi^{n-2} \\
  &= \varphi^{n-2}(\varphi + 1) \\
  &= \varphi^{n-2} \times \varphi^2 \\
  &= \varphi^n.
  \end{aligned}
  $$

  Donc $P(n + 1)$ est vraie.

  **Conclusion.** $P(n)$ est vraie pour tout entier $n \geq 1$.

  > **2.b. Démarche.** On regarde ce que demande l’hérédité.

  Pour minorer $F_{n+1} = F_n + F_{n-1}$, il faudrait minorer **deux** termes, $F_n$ et $F_{n-1}$. La propriété « $F_n \geq \varphi^{n-2}$ » ne donne que le premier : l’hérédité est bloquée. En incluant deux termes consécutifs dans $P(n)$, on dispose des deux à chaque étape.

  > **3. Démarche.** On minore $\varphi^{n-2}$ pour $n \geq 2$, puis on applique le théorème de comparaison.

  $F_1 = 1$, et pour $n \geq 2$, $n - 2 \geq 0$ et $\varphi > 1$ donnent $\varphi^{n-2} \geq 1$, donc $F_n \geq 1$.

  Comme $\varphi > 1$, $\lim\limits_{n \to +\infty} \varphi^n = +\infty$, donc $\varphi^{n-2} = \dfrac{\varphi^n}{\varphi^2}$ tend vers $+\infty$. Par comparaison, $\lim\limits_{n \to +\infty} F_n = +\infty$.

  > **4. Démarche.** On calcule les premiers termes de Fibonacci, puis on divise la relation de récurrence par $F_{n+1}$, qui n’est pas nul.

  $F_0, \ldots, F_7$ valent $0, 1, 1, 2, 3, 5, 8, 13$. Donc $r_1 = 1$, $r_2 = 2$, $r_3 = \dfrac{3}{2}$, $r_4 = \dfrac{5}{3}$, $r_5 = \dfrac{8}{5}$ et $r_6 = \dfrac{13}{8}$.

  Comme $F_{n+1} \geq 1$ :

  $$
  \begin{aligned}
  r_{n+1} &= \frac{F_{n+2}}{F_{n+1}} \\
  &= \frac{F_{n+1} + F_n}{F_{n+1}} \\
  &= 1 + \frac{F_n}{F_{n+1}} \\
  &= 1 + \frac{1}{r_n}.
  \end{aligned}
  $$

  > **5. Démarche.** Récurrence en utilisant la décroissance de la fonction inverse.

  **Initialisation.** $r_1 = 1$ : $1 \leq r_1 \leq 2$.

  **Hérédité.** Soit $n \geq 1$ tel que $1 \leq r_n \leq 2$. La fonction inverse est décroissante sur $\interoo{0}{+\infty}$, donc $\dfrac{1}{2} \leq \dfrac{1}{r_n} \leq 1$, puis $\dfrac{3}{2} \leq r_{n+1} \leq 2$. A fortiori, $1 \leq r_{n+1} \leq 2$.

  **Conclusion.** Pour tout entier $n \geq 1$, $1 \leq r_n \leq 2$.

  > **6. Démarche.** On regarde le sens de variation de $f$ et les premiers termes.

  **Étape 1 : $f$ renverse l’ordre.** La fonction $f$ est **décroissante** sur $\interoo{0}{+\infty}$. Si $r_n \leq r_{n+1}$, alors $f(r_n) \geq f(r_{n+1})$, c’est-à-dire $r_{n+1} \geq r_{n+2}$ : le sens de variation ne se transmet pas d’un rang au suivant.

  **Étape 2 : premiers termes.** D’ailleurs $r_1 < r_2$, $r_2 > r_3$ et $r_3 < r_4$ : la suite n’est pas monotone.

  **Conclusion.** Le théorème de convergence monotone ne s’applique pas à la suite $(r_n)$.

  > **7. Démarche.** On soustrait $\varphi = 1 + \dfrac{1}{\varphi}$ à $r_{n+1} = 1 + \dfrac{1}{r_n}$ ; l’écart à $\varphi$ est alors multiplié par un facteur que l’on majore.

  **Étape 1 : calculer la différence.**

  $$
  \begin{aligned}
  r_{n+1} - \varphi &= \left(1 + \frac{1}{r_n}\right) - \left(1 + \frac{1}{\varphi}\right) \\
  &= \frac{1}{r_n} - \frac{1}{\varphi} \\
  &= \frac{\varphi - r_n}{\varphi\,r_n}.
  \end{aligned}
  $$

  **Étape 2 : distance et signe.**

  - En valeur absolue, $\lvert r_{n+1} - \varphi \rvert = \dfrac{\lvert r_n - \varphi \rvert}{\varphi\,r_n} \leq \dfrac{\lvert r_n - \varphi \rvert}{\varphi}$, car $r_n \geq 1$.
  - Comme $\varphi\,r_n > 0$, $r_{n+1} - \varphi$ a le signe de $\varphi - r_n$, c’est-à-dire le signe contraire de $r_n - \varphi$ : les termes sautent d’un côté à l’autre de $\varphi$.

  > **8. Démarche.** Récurrence à partir de la question 7, puis théorème des gendarmes.

  **Initialisation.** $\lvert r_1 - \varphi \rvert = \varphi - 1 = \dfrac{1}{\varphi}$ (question 1).

  **Hérédité.** Si $\lvert r_n - \varphi \rvert \leq \left(\dfrac{1}{\varphi}\right)^n$, alors $\lvert r_{n+1} - \varphi \rvert \leq \dfrac{1}{\varphi}\lvert r_n - \varphi \rvert \leq \left(\dfrac{1}{\varphi}\right)^{n+1}$.

  **Conclusion.** Pour tout $n \geq 1$, $-\left(\dfrac{1}{\varphi}\right)^n \leq r_n - \varphi \leq \left(\dfrac{1}{\varphi}\right)^n$.

  Comme $0 < \dfrac{1}{\varphi} < 1$, $\left(\dfrac{1}{\varphi}\right)^n$ tend vers $0$. D’après le théorème des gendarmes, $r_n - \varphi$ tend vers $0$ : la suite $(r_n)$ converge vers $\varphi$.

  > **9. Démarche.** On cherche le premier rang où $\left(\dfrac{1}{\varphi}\right)^n \leq 10^{-6}$, c’est-à-dire $\varphi^n \geq 10^6$.

  **Étape 1 : condition suffisante.** D’après la question 8, il suffit que $\left(\dfrac{1}{\varphi}\right)^n \leq 10^{-6}$, c’est-à-dire $\varphi^n \geq 10^6$.

  **Étape 2 : premier rang.** À la calculatrice :

  $$
  \varphi^{28} \approx 710\,647 < 10^6
  $$

  et

  $$
  \varphi^{29} \approx 1\,149\,851 \geq 10^6.
  $$

  Comme $\varphi > 1$, la suite $(\varphi^n)$ est croissante : la condition est vraie pour tout $n \geq 29$.

  **Conclusion.** Pour tout $n \geq 29$, $\lvert r_n - \varphi \rvert \leq 10^{-6}$. Par exemple, $r_{29} = \dfrac{832\,040}{514\,229}$ convient.

  *Remarque :* en réalité, l’écart est bien plus petit, environ $2 \times 10^{-12}$ pour $n = 29$. En effet, à partir du rang $2$, $r_n \geq \dfrac{3}{2}$, donc le facteur $\dfrac{1}{\varphi\,r_n}$ est inférieur à $\dfrac{2}{3\varphi} \approx 0{,}41$, et pas seulement à $\dfrac{1}{\varphi} \approx 0{,}62$.

  **À retenir.** Pour une suite $u_{n+1} = f(u_n)$ avec $f$ **décroissante**, la suite n’est en général pas monotone. On montre alors que l’écart à la limite est multiplié à chaque étape par un nombre $k < 1$ : $\lvert u_{n+1} - \ell \rvert \leq k\lvert u_n - \ell \rvert$, d’où $\lvert u_n - \ell \rvert \leq C k^n$, et on conclut avec les gendarmes. Pour une récurrence qui utilise deux termes, on démontre une propriété portant sur deux termes consécutifs.
---
