---
titre: La série harmonique et la constante d’Euler
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - calcul-integral
  - logarithme
  - suites
ordre: 2
enonce: |
  Pour tout entier $n \geq 1$, on pose

  $$
  H_n = 1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n} = \sum_{k=1}^{n} \frac{1}{k}.
  $$

  **Partie A. Encadrer $H_n$ par des intégrales**

  1. Soit $k \geq 1$ un entier. Montrer que
     $$
     \frac{1}{k + 1} \leq \int_k^{k+1} \frac{\mathrm{d}t}{t} \leq \frac{1}{k},
     $$
     et calculer cette intégrale. Illustrer par un dessin avec des rectangles.
  2. En déduire que, pour tout entier $n \geq 1$, $\ln(n + 1) \leq H_n \leq 1 + \ln n$.
  3. Déterminer la limite de $H_n$, puis celle de $\dfrac{H_n}{\ln n}$ (pour $n \geq 2$).

  **Partie B. La constante d’Euler**

  Pour tout entier $n \geq 1$, on pose $u_n = H_n - \ln n$ et $v_n = H_n - \ln(n + 1)$.

  4. Montrer que la suite $(u_n)$ est décroissante et que la suite $(v_n)$ est croissante.
  5. Montrer que $v_n \leq u_n$ pour tout $n \geq 1$, puis que les deux suites convergent vers une même limite, notée $\gamma$ (**constante d’Euler**).
  6. Calculer $u_{10}$ et $v_{10}$ à $10^{-3}$ près. En déduire un encadrement de $\gamma$ d’amplitude inférieure à $0{,}1$.

  **Partie C. Conséquences**

  7. Montrer que $H_{2n} - H_n$ tend vers $\ln 2$ quand $n$ tend vers $+\infty$.
  8. On cherche le plus petit entier $n$ tel que $H_n \geq 10$. À l’aide de la question 2, montrer que ce rang est compris entre $8\,104$ et $22\,026$. En admettant que $\gamma \approx 0{,}5772$, en donner une valeur approchée.
indices:
  - |
    Piste générale : sur $\interff{k}{k + 1}$, la fonction inverse est décroissante, donc comprise entre $\dfrac{1}{k + 1}$ et $\dfrac{1}{k}$ ; on intègre l’encadrement, puis on additionne les inégalités obtenues pour plusieurs valeurs de $k$ (la somme des intégrales se simplifie avec la relation de Chasles).
  - |
    Plus précis : $u_{n+1} - u_n = \dfrac{1}{n + 1} - \displaystyle\int_n^{n+1} \frac{\mathrm{d}t}{t}$, et $v_{n+1} - v_n = \dfrac{1}{n + 1} - \displaystyle\int_{n+1}^{n+2} \frac{\mathrm{d}t}{t}$. Une suite décroissante minorée converge. Pour la question 7, écris $H_{2n} - H_n = u_{2n} - u_n + \ln 2$.
correction: |
  > **1. Démarche.** On encadre la fonction intégrée par des constantes, puis on intègre l’encadrement sur un intervalle de longueur $1$.

  **Étape 1 : encadrer la fonction inverse, puis l’intégrale.** Pour $t \in \interff{k}{k + 1}$, la fonction inverse étant décroissante sur $\interoo{0}{+\infty}$ : $\dfrac{1}{k + 1} \leq \dfrac{1}{t} \leq \dfrac{1}{k}$. Par croissance de l’intégrale, sur un intervalle de longueur $1$ :

  $$
  \frac{1}{k + 1} \leq \int_k^{k+1} \frac{\mathrm{d}t}{t} \leq \frac{1}{k}.
  $$

  **Étape 2 : calculer l’intégrale.**

  $$
  \begin{aligned}
  \int_k^{k+1} \frac{\mathrm{d}t}{t} &= \big[\ln t\big]_k^{k+1} \\
  &= \ln(k + 1) - \ln k.
  \end{aligned}
  $$

  **Conclusion.** Pour tout entier $k \geq 1$, $\dfrac{1}{k + 1} \leq \ln(k + 1) - \ln k \leq \dfrac{1}{k}$.

  *Interprétation :* l’aire sous l’hyperbole entre $k$ et $k + 1$ est comprise entre l’aire du rectangle de hauteur $\dfrac{1}{k + 1}$ (sous la courbe) et celle du rectangle de hauteur $\dfrac{1}{k}$ (au-dessus de la courbe), tous deux de largeur $1$.

  > **2. Démarche.** On additionne l’inégalité de droite pour $k$ de $1$ à $n$, et celle de gauche pour $k$ de $1$ à $n - 1$. Les logarithmes se télescopent.

  **Étape 1 : minorer $H_n$.** En additionnant $\ln(k + 1) - \ln k \leq \dfrac{1}{k}$ pour $k = 1, \ldots, n$ :

  $$
  \ln(n + 1) - \ln 1 \leq \sum_{k=1}^{n} \frac{1}{k},
  $$

  soit

  $$
  \ln(n + 1) \leq H_n.
  $$

  **Étape 2 : majorer $H_n$.** Pour $n \geq 2$, en additionnant $\dfrac{1}{k + 1} \leq \ln(k + 1) - \ln k$ pour $k = 1, \ldots, n - 1$ :

  $$
  \frac{1}{2} + \cdots + \frac{1}{n} \leq \ln n,
  $$

  soit

  $$
  H_n - 1 \leq \ln n.
  $$

  **Conclusion.** Pour $n = 1$, $H_1 = 1 = 1 + \ln 1$. Donc $\ln(n + 1) \leq H_n \leq 1 + \ln n$ pour tout $n \geq 1$.

  > **3. Démarche.** Minoration par une suite qui tend vers $+\infty$, puis gendarmes après division par $\ln n > 0$.

  **Étape 1 : limite de $H_n$.** Quand $n$ tend vers $+\infty$, $\ln(n + 1)$ tend vers $+\infty$. Comme $H_n \geq \ln(n + 1)$, on obtient par comparaison $\lim\limits_{n \to +\infty} H_n = +\infty$.

  *Remarque :* la somme des inverses des entiers dépasse donc n’importe quel nombre, même si ses termes tendent vers $0$.

  **Étape 2 : encadrement du quotient.** Pour $n \geq 2$, $\ln n > 0$. On divise l’encadrement de $H_n$ par $\ln n$ :

  $$
  \frac{\ln(n + 1)}{\ln n} \leq \frac{H_n}{\ln n} \leq \frac{1}{\ln n} + 1.
  $$

  **Étape 3 : limite du majorant.** Comme $\ln n$ tend vers $+\infty$, $\dfrac{1}{\ln n} + 1$ tend vers $1$.

  **Étape 4 : limite du minorant.** On écrit $n + 1 = n\left(1 + \dfrac{1}{n}\right)$ :

  $$
  \begin{aligned}
  \frac{\ln(n + 1)}{\ln n} &= \frac{\ln n + \ln\left(1 + \frac{1}{n}\right)}{\ln n} \\
  &= 1 + \frac{\ln\left(1 + \frac{1}{n}\right)}{\ln n}.
  \end{aligned}
  $$

  Le numérateur $\ln\left(1 + \dfrac{1}{n}\right)$ tend vers $\ln 1 = 0$ et le dénominateur tend vers $+\infty$ : ce quotient tend vers $0$, donc le minorant tend vers $1$.

  **Conclusion.** D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} \dfrac{H_n}{\ln n} = 1$.

  > **4. Démarche.** On calcule les différences de deux termes consécutifs et on reconnaît les intégrales de la question 1.

  **Étape 1 : $(u_n)$ est décroissante.**

  $$
  \begin{aligned}
  u_{n+1} - u_n &= \frac{1}{n + 1} - \big(\ln(n + 1) - \ln n\big) \\
  &= \frac{1}{n + 1} - \int_n^{n+1} \frac{\mathrm{d}t}{t} \leq 0,
  \end{aligned}
  $$

  d’après la question 1 avec $k = n$ (inégalité de gauche). Donc $(u_n)$ est décroissante.

  **Étape 2 : $(v_n)$ est croissante.**

  $$
  \begin{aligned}
  v_{n+1} - v_n &= \frac{1}{n + 1} - \big(\ln(n + 2) - \ln(n + 1)\big) \\
  &= \frac{1}{n + 1} - \int_{n+1}^{n+2} \frac{\mathrm{d}t}{t} \geq 0,
  \end{aligned}
  $$

  d’après la question 1 avec $k = n + 1$ (inégalité de droite). Donc $(v_n)$ est croissante.

  > **5. Démarche.** $u_n - v_n = \ln\left(1 + \dfrac{1}{n}\right)$ est positif et tend vers $0$. Une suite décroissante minorée converge, une suite croissante majorée aussi.

  **Étape 1 : comparer $u_n$ et $v_n$.**

  $$
  \begin{aligned}
  u_n - v_n &= \ln(n + 1) - \ln n \\
  &= \ln\left(1 + \frac{1}{n}\right) \geq 0,
  \end{aligned}
  $$

  donc $v_n \leq u_n$ pour tout $n \geq 1$.

  **Étape 2 : convergence de chaque suite.** Comme $(v_n)$ est croissante et $(u_n)$ décroissante, pour tout $n \geq 1$ :

  $$
  v_1 \leq v_n \leq u_n \leq u_1.
  $$

  - $(u_n)$ est décroissante et minorée par $v_1$ : elle converge vers un réel $\gamma$.
  - $(v_n)$ est croissante et majorée par $u_1$ : elle converge vers un réel $\gamma'$.

  **Étape 3 : les limites sont égales.** La fonction $\ln$ est continue en $1$, donc $u_n - v_n = \ln\left(1 + \dfrac{1}{n}\right)$ tend vers $\ln 1 = 0$. Or $u_n - v_n$ tend aussi vers $\gamma - \gamma'$. Donc $\gamma - \gamma' = 0$.

  **Conclusion.** Les deux suites convergent vers la même limite $\gamma$.

  > **6. Démarche.** Comme $(v_n)$ croît vers $\gamma$ et $(u_n)$ décroît vers $\gamma$, on a $v_n \leq \gamma \leq u_n$ pour tout $n$.

  **Étape 1 : valeurs approchées.** $H_{10} = \dfrac{7\,381}{2\,520} \approx 2{,}928\,97$. Donc :

  $$
  u_{10} = H_{10} - \ln 10 \approx 0{,}626
  $$

  et

  $$
  v_{10} = H_{10} - \ln 11 \approx 0{,}531.
  $$

  **Étape 2 : encadrer $\gamma$.** Une suite croissante est majorée par sa limite, une suite décroissante minorée par la sienne : $v_{10} \leq \gamma \leq u_{10}$, d’où $0{,}531 \leq \gamma \leq 0{,}627$, encadrement d’amplitude $\ln\dfrac{11}{10} \approx 0{,}095 < 0{,}1$. (En fait, $\gamma \approx 0{,}5772$ ; on ne sait toujours pas si c’est une fraction.)

  > **7. Démarche.** On fait apparaître $u_{2n}$ et $u_n$, qui ont la même limite $\gamma$.

  $$
  \begin{aligned}
  H_{2n} - H_n &= \big(u_{2n} + \ln(2n)\big) - \big(u_n + \ln n\big) \\
  &= u_{2n} - u_n + \ln 2.
  \end{aligned}
  $$

  $(u_{2n})$ est extraite de $(u_n)$ : elle tend aussi vers $\gamma$. Donc $H_{2n} - H_n \to \gamma - \gamma + \ln 2 = \ln 2$. Autrement dit, $\dfrac{1}{n + 1} + \dfrac{1}{n + 2} + \cdots + \dfrac{1}{2n} \to \ln 2$.

  > **8. Démarche.** $H_n \leq 1 + \ln n$ donne une condition nécessaire, $\ln(n + 1) \leq H_n$ une condition suffisante. Avec $\gamma$, $H_n \approx \ln n + \gamma$.

  **Étape 1 : encadrer le rang.**

  - Si $H_n \geq 10$, alors $1 + \ln n \geq 10$, donc $n \geq \mathrm{e}^9 \approx 8\,103{,}08$, soit $n \geq 8\,104$.
  - Si $\ln(n + 1) \geq 10$, c’est-à-dire $n \geq \mathrm{e}^{10} - 1 \approx 22\,025{,}5$, soit $n \geq 22\,026$, alors $H_n \geq 10$.

  **Étape 2 : valeur approchée.** Le plus petit rang cherché est donc compris entre $8\,104$ et $22\,026$. Comme $u_n = H_n - \ln n$ tend vers $\gamma$, $H_n \approx \ln n + \gamma$ pour $n$ grand, et $H_n \geq 10$ dès que $\ln n \geq 10 - \gamma$ environ, soit $n \approx \mathrm{e}^{10 - 0{,}5772} \approx 12\,367$. (Le rang exact est bien $12\,367$.)

  **À retenir.** Pour encadrer une somme $\displaystyle\sum f(k)$ avec $f$ monotone, on la compare à l’intégrale de $f$ en encadrant $f$ sur chaque intervalle $\interff{k}{k + 1}$ : c’est la méthode des rectangles. Deux suites, l’une croissante et l’autre décroissante, dont la différence tend vers $0$, convergent vers la même limite.
---
