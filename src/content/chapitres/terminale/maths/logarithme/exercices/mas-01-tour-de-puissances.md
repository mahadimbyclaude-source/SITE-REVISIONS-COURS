---
titre: La tour de puissances infinie
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - logarithme
  - suites
  - continuite
ordre: 1
enonce: |
  Pour un réel $a > 0$ et un réel $x$, on pose $a^x = \mathrm{e}^{x \ln a}$. Pour $x$ entier, on retrouve la puissance habituelle, car $\mathrm{e}^{n \ln a} = \left(\mathrm{e}^{\ln a}\right)^n = a^n$. On a aussi $\ln\left(a^x\right) = x \ln a$.

  Peut-on donner un sens à la « tour infinie » ${\sqrt{2}}^{{\sqrt{2}}^{{\sqrt{2}}^{\cdots}}}$ ? Pour un réel $a > 1$, on étudie la suite $(u_n)$ définie par $u_0 = 1$ et, pour tout $n \in \N$, $u_{n+1} = a^{u_n}$. Ainsi $u_1 = a$, $u_2 = a^a$, $u_3 = a^{\left(a^a\right)}$, etc.

  **Partie A. Une fonction utile**

  Soit $f$ la fonction définie sur $\interoo{0}{+\infty}$ par $f(x) = \dfrac{\ln x}{x}$.

  1. Étudier les variations de $f$ et ses limites en $0$ et en $+\infty$. Montrer que $f(x) \leq \dfrac{1}{\mathrm{e}}$ pour tout $x > 0$.
  2. Montrer que l’équation $f(x) = \dfrac{\ln 2}{2}$ a exactement deux solutions dans $\interoo{0}{+\infty}$ : $2$ et $4$.
  3. Soit $a > 1$ et $x > 0$. Montrer que $a^x = x$ si et seulement si $f(x) = \ln a$.

  **Partie B. La tour de $\sqrt{2}$**

  Dans cette partie, $a = \sqrt{2}$.

  4. Donner des valeurs approchées de $u_1$, $u_2$ et $u_3$.
  5. Montrer par récurrence que, pour tout $n \in \N$ : $1 \leq u_n \leq u_{n+1} \leq 2$.
  6. En déduire que la suite $(u_n)$ converge, puis que sa limite est $2$.
  7. Un élève raisonne ainsi : « Si $x^{x^{x^{\cdots}}} = 4$, alors l’exposant du premier $x$ est la tour elle-même, donc $x^4 = 4$ et $x = \sqrt{2}$. Mais si $x^{x^{x^{\cdots}}} = 2$, alors $x^2 = 2$ et $x = \sqrt{2}$ aussi. Donc $2 = 4$. » Où est l’erreur ?

  **Partie C. Pour quelles valeurs de $a$ la tour existe-t-elle ?**

  Dans cette partie, $a$ est un réel quelconque strictement supérieur à $1$.

  8. Montrer que la suite $(u_n)$ est strictement croissante.
  9. On suppose que $(u_n)$ converge vers un réel $\ell$. Montrer que $f(\ell) = \ln a$, puis que $a \leq \mathrm{e}^{\frac{1}{\mathrm{e}}}$.
  10. Réciproquement, on suppose que $1 < a \leq \mathrm{e}^{\frac{1}{\mathrm{e}}}$. Montrer que $u_n \leq \mathrm{e}$ pour tout $n \in \N$, puis que $(u_n)$ converge. Quelle est sa limite lorsque $a = \mathrm{e}^{\frac{1}{\mathrm{e}}}$ ?
  11. On prend $a = 1{,}5$. Calculer quelques termes de la suite à la calculatrice, puis démontrer que $\lim\limits_{n \to +\infty} u_n = +\infty$.
indices:
  - |
    Piste générale : la fonction $x \mapsto a^x = \mathrm{e}^{x \ln a}$ est continue et strictement croissante quand $a > 1$, car $\ln a > 0$. Une suite croissante et majorée converge, et la limite d’une suite $u_{n+1} = g(u_n)$, avec $g$ continue, vérifie $g(\ell) = \ell$.
  - |
    Plus précis : en 3, applique $\ln$ aux deux membres de $a^x = x$. En 6, la question 3 avec $a = \sqrt{2}$ donne $f(\ell) = \ln\sqrt{2} = \dfrac{\ln 2}{2}$. En 10, pour l’hérédité, écris $u_{n+1} = \mathrm{e}^{u_n \ln a}$ et majore $u_n \ln a$ par $\mathrm{e} \times \dfrac{1}{\mathrm{e}}$. En 11, raisonne par l’absurde avec la question 9.
correction: |
  > **1. Démarche.** On dérive le quotient, on étudie le signe de $1 - \ln x$, et on calcule les limites : en $0$, ce n’est pas une forme indéterminée ; en $+\infty$, ce sont les croissances comparées.

  $f$ est dérivable sur $\interoo{0}{+\infty}$ et $f'(x) = \dfrac{\frac{1}{x} \times x - \ln x}{x^2} = \dfrac{1 - \ln x}{x^2}$. Or $1 - \ln x > 0 \iff \ln x < 1 \iff x < \mathrm{e}$. Donc $f$ est strictement croissante sur $\interof{0}{\mathrm{e}}$ et strictement décroissante sur $\interfo{\mathrm{e}}{+\infty}$, avec un maximum $f(\mathrm{e}) = \dfrac{1}{\mathrm{e}}$. En particulier, $f(x) \leq \dfrac{1}{\mathrm{e}}$ pour tout $x > 0$.

  En $0$ : $\ln x \to -\infty$ et $\dfrac{1}{x} \to +\infty$, donc par produit $\lim\limits_{x \to 0} f(x) = -\infty$. En $+\infty$ : $\lim\limits_{x \to +\infty} f(x) = 0$ par croissances comparées.

  > **2. Démarche.** On vérifie que $2$ et $4$ sont solutions, puis on montre qu’il n’y en a pas d’autre : sur chaque intervalle où $f$ est strictement monotone, il y a au plus une solution.

  $f(2) = \dfrac{\ln 2}{2}$ et $f(4) = \dfrac{\ln 4}{4} = \dfrac{2\ln 2}{4} = \dfrac{\ln 2}{2}$ : $2$ et $4$ sont solutions.

  $f$ est strictement croissante sur $\interof{0}{\mathrm{e}}$ : elle y prend au plus une fois chaque valeur, donc $2$ (qui est dans cet intervalle, car $2 < \mathrm{e}$) est la seule solution dans $\interof{0}{\mathrm{e}}$. De même, $4 > \mathrm{e}$ est la seule solution dans $\interfo{\mathrm{e}}{+\infty}$, où $f$ est strictement décroissante. L’équation a exactement deux solutions, $2$ et $4$.

  > **3. Démarche.** Les deux membres sont strictement positifs : on peut appliquer $\ln$, qui conserve les égalités dans les deux sens.

  Comme $a^x > 0$ et $x > 0$ :

  $$
  \begin{aligned}
  a^x = x &\iff \ln\left(a^x\right) = \ln x \\
  &\iff x \ln a = \ln x \\
  &\iff \ln a = \frac{\ln x}{x} = f(x).
  \end{aligned}
  $$

  > **4. Démarche.** On calcule à la calculatrice, en utilisant $\left(\sqrt{2}\right)^x = \mathrm{e}^{\frac{x \ln 2}{2}}$.

  $u_1 = \sqrt{2} \approx 1{,}4142$, $u_2 = \sqrt{2}^{\sqrt{2}} \approx 1{,}6325$ et $u_3 \approx 1{,}7608$. La suite semble croissante, et rester sous $2$.

  > **5. Démarche.** La fonction $g : x \mapsto \sqrt{2}^{\,x}$ est strictement croissante : on applique $g$ à l’encadrement du rang $n$, et on obtient celui du rang $n + 1$.

  La fonction $g : x \mapsto \mathrm{e}^{\frac{x \ln 2}{2}}$ est strictement croissante sur $\R$, car $\dfrac{\ln 2}{2} > 0$. On a $g(1) = \sqrt{2}$ et $g(2) = \mathrm{e}^{\ln 2} = 2$.

  **Initialisation.** $u_0 = 1$ et $u_1 = \sqrt{2}$, donc $1 \leq u_0 \leq u_1 \leq 2$.

  **Hérédité.** Supposons $1 \leq u_n \leq u_{n+1} \leq 2$ pour un entier $n$. Comme $g$ est croissante, $g(1) \leq g(u_n) \leq g(u_{n+1}) \leq g(2)$, soit $\sqrt{2} \leq u_{n+1} \leq u_{n+2} \leq 2$. Comme $\sqrt{2} \geq 1$, on obtient $1 \leq u_{n+1} \leq u_{n+2} \leq 2$.

  **Conclusion.** Pour tout $n \in \N$, $1 \leq u_n \leq u_{n+1} \leq 2$.

  > **6. Démarche.** Croissante et majorée, la suite converge. La limite d’une suite $u_{n+1} = g(u_n)$, avec $g$ continue, est un point fixe de $g$ : la question 3 transforme cela en équation sur $f$, que la question 2 résout.

  $(u_n)$ est croissante et majorée par $2$ : elle converge vers un réel $\ell$, et par passage à la limite $1 \leq \ell \leq 2$. La fonction $g$ est continue sur $\R$ et $u_{n+1} = g(u_n)$, donc $\ell = g(\ell)$, c’est-à-dire $\sqrt{2}^{\,\ell} = \ell$. D’après la question 3 avec $a = \sqrt{2}$ :

  $$
  f(\ell) = \ln \sqrt{2} = \frac{\ln 2}{2}.
  $$

  D’après la question 2, $\ell = 2$ ou $\ell = 4$. Comme $\ell \leq 2$, $\ell = 2$. À la calculatrice, $u_{10} \approx 1{,}9837$ et $u_{20} \approx 1{,}9996$.

  > **7. Démarche.** On distingue « si la tour vaut $4$, alors $x = \sqrt{2}$ » et « si $x = \sqrt{2}$, alors la tour vaut $4$ » : le raisonnement de l’élève ne donne que la première implication.

  Le raisonnement montre seulement : **si** la tour converge vers $4$, **alors** $x^4 = 4$, donc $x = \sqrt{2}$. C’est une condition nécessaire, pas une preuve que la tour de $\sqrt{2}$ vaut $4$. Or la question 6 montre que la tour de $\sqrt{2}$ vaut $2$. Conclusion : aucun réel $x$ n’a une tour égale à $4$. L’équation $x^{x^{x^{\cdots}}} = 4$ n’a pas de solution, et l’élève a « résolu » une équation impossible.

  On voit le même phénomène dans la question 6 : $4$ vérifie bien $\sqrt{2}^{\,4} = 4$, mais ce n’est pas la limite, car la suite reste sous $2$.

  > **8. Démarche.** Même récurrence que dans la partie B : $x \mapsto a^x$ est strictement croissante, donc elle conserve l’ordre entre deux termes consécutifs.

  Comme $a > 1$, $\ln a > 0$ et la fonction $g : x \mapsto \mathrm{e}^{x \ln a}$ est strictement croissante sur $\R$. Montrons par récurrence que $u_n < u_{n+1}$ pour tout $n$.

  **Initialisation.** $u_0 = 1 < a = u_1$.

  **Hérédité.** Si $u_n < u_{n+1}$, alors $g(u_n) < g(u_{n+1})$, soit $u_{n+1} < u_{n+2}$.

  **Conclusion.** La suite $(u_n)$ est strictement croissante.

  > **9. Démarche.** Comme en 6, la limite est un point fixe de $g$. La question 3 donne $f(\ell) = \ln a$, et la question 1 dit que $f$ ne dépasse jamais $\dfrac{1}{\mathrm{e}}$.

  La fonction $g$ est continue, donc $\ell = g(\ell) = a^\ell$. La suite est croissante, donc $u_n \geq u_0 = 1$ et $\ell \geq 1 > 0$. D’après la question 3, $f(\ell) = \ln a$. Or $f(\ell) \leq \dfrac{1}{\mathrm{e}}$ d’après la question 1, donc $\ln a \leq \dfrac{1}{\mathrm{e}}$, et par croissance de l’exponentielle, $a \leq \mathrm{e}^{\frac{1}{\mathrm{e}}} \approx 1{,}4447$.

  > **10. Démarche.** On montre par récurrence que la suite est majorée par $\mathrm{e}$, en utilisant $\ln a \leq \dfrac{1}{\mathrm{e}}$. Croissante et majorée, elle converge.

  **Initialisation.** $u_0 = 1 \leq \mathrm{e}$.

  **Hérédité.** Supposons $u_n \leq \mathrm{e}$. Comme $\ln a > 0$, $u_n \ln a \leq \mathrm{e} \ln a \leq \mathrm{e} \times \dfrac{1}{\mathrm{e}} = 1$. Par croissance de l’exponentielle, $u_{n+1} = \mathrm{e}^{u_n \ln a} \leq \mathrm{e}^1 = \mathrm{e}$.

  **Conclusion.** Pour tout $n$, $u_n \leq \mathrm{e}$. La suite $(u_n)$ est croissante (question 8) et majorée par $\mathrm{e}$ : elle converge.

  Si $a = \mathrm{e}^{\frac{1}{\mathrm{e}}}$, sa limite $\ell$ vérifie $\ell \leq \mathrm{e}$ et, d’après la question 9, $f(\ell) = \ln a = \dfrac{1}{\mathrm{e}}$. D’après le tableau de variations de la question 1, $f$ ne prend la valeur $\dfrac{1}{\mathrm{e}}$ qu’en $\mathrm{e}$ : donc $\ell = \mathrm{e}$. La convergence est très lente : $u_{1\,000} \approx 2{,}713$.

  Conclusion de la partie C : pour $a > 1$, la tour infinie a un sens si et seulement si $a \leq \mathrm{e}^{\frac{1}{\mathrm{e}}}$.

  > **11. Démarche.** On a $1{,}5 > \mathrm{e}^{\frac{1}{\mathrm{e}}}$ : la question 9 interdit la convergence. Une suite croissante qui ne converge pas tend vers $+\infty$.

  À la calculatrice : $u_4 \approx 2{,}349$, $u_8 \approx 3{,}644$, $u_{10} \approx 5{,}91$, $u_{11} \approx 10{,}99$, $u_{12} \approx 86{,}2$, et $u_{13}$ dépasse $10^{15}$.

  Comme $\mathrm{e}^{\frac{1}{\mathrm{e}}} \approx 1{,}4447 < 1{,}5$, la question 9 montre que $(u_n)$ ne converge pas. Si $(u_n)$ était majorée, elle serait croissante et majorée, donc convergente : c’est impossible. Elle est donc croissante et non majorée, et une telle suite tend vers $+\infty$.

  **À retenir.** Pour une suite $u_{n+1} = g(u_n)$, l’équation $g(\ell) = \ell$ donne les limites **possibles**, pas la limite : il faut encore localiser la suite (ici, $u_n \leq 2$) pour choisir la bonne solution, ou montrer qu’aucune ne convient. Et un raisonnement du type « si la limite existe, alors… » ne prouve jamais que la limite existe.
---
