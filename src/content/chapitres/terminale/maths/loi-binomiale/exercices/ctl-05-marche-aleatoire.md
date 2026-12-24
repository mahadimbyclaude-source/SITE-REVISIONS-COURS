---
titre: Une marche au hasard
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - loi-binomiale
  - suites
  - denombrement
ordre: 5

enonce: |
  Un pion part de l’origine d’un axe gradué. À chaque étape, on lance une pièce équilibrée : si elle tombe sur « pile », le pion avance d’une unité ; sur « face », il recule d’une unité. Les lancers sont indépendants. Après $m$ étapes, on note $X_m$ le nombre de « pile » obtenus et $S_m$ la position du pion.

  **Partie A. Position du pion**

  1. Quelle est la loi de $X_m$ ? Justifier que $S_m = 2X_m - m$.
  2. Calculer $E(S_m)$ et $V(S_m)$. Interpréter.
  3. Justifier que $S_m$ a la même parité que $m$. En déduire qu’un retour à l’origine n’est possible qu’après un nombre pair d’étapes.

  **Partie B. Retour à l’origine**

  Pour tout entier $n \geq 1$, on note $u_n = P(S_{2n} = 0)$ la probabilité que le pion soit à l’origine après $2n$ étapes.

  4. Montrer que $u_n = \dfrac{1}{4^n}\dbinom{2n}{n}$. Calculer $u_1$, $u_2$ et $u_5$.
  5. Montrer que, pour tout $n \geq 1$, $\dfrac{u_{n+1}}{u_n} = \dfrac{2n + 1}{2n + 2}$. En déduire le sens de variation de la suite $(u_n)$.
  6. Montrer par récurrence que, pour tout $n \geq 1$, $(2n + 1)\,u_n^2 \leq 1$. On pourra utiliser l’inégalité $(2n + 1)(2n + 3) \leq (2n + 2)^2$, que l’on justifiera.
  7. En déduire la limite de la suite $(u_n)$, puis montrer que $u_{50} < 0,1$. Interpréter.
  8. Montrer de même que, pour tout $n \geq 1$, $4n\,u_n^2 \geq 1$. En déduire un encadrement de $u_n$.

indices:
  - |
    Question 1 : chaque étape est une épreuve de Bernoulli de paramètre $\dfrac{1}{2}$ ; après $m$ étapes, le pion a avancé $X_m$ fois et reculé $m - X_m$ fois. Question 2 : $E(aX + b) = aE(X) + b$ et $V(aX + b) = a^2V(X)$.
  - |
    Question 4 : $S_{2n} = 0 \iff X_{2n} = n$. Question 5 : $\dbinom{2n + 2}{n + 1} = \dfrac{(2n + 2)!}{(n + 1)!^2}$ ; simplifie le quotient avec $(2n + 2)! = (2n + 2)(2n + 1)(2n)!$. Question 6 : $(2n + 3)u_{n+1}^2 = (2n + 1)u_n^2 \times \dfrac{(2n + 1)(2n + 3)}{(2n + 2)^2}$.

correction: |
  > **1. Démarche.** On reconnaît un schéma de Bernoulli, puis on exprime la position avec le nombre d’avancées et de reculs.

  **Étape 1 : loi de $X_m$.** Un lancer est une épreuve de Bernoulli de succès « pile », de probabilité $\dfrac{1}{2}$. On répète $m$ fois l’épreuve, de façon identique et indépendante, et $X_m$ compte les succès : $X_m$ suit la loi $\mathcal{B}\left(m\,;\,\dfrac{1}{2}\right)$.

  **Étape 2 : position.** Le pion avance $X_m$ fois d’une unité et recule $m - X_m$ fois d’une unité :

  $$
  S_m = X_m - (m - X_m) = 2X_m - m.
  $$

  > **2. Démarche.** $S_m$ est une fonction affine de $X_m$.

  **Étape 1 : espérance.** $E(X_m) = \dfrac{m}{2}$, donc :

  $$
  \begin{aligned}
  E(S_m) &= 2E(X_m) - m \\
  &= 2 \times \frac{m}{2} - m \\
  &= 0.
  \end{aligned}
  $$

  **Étape 2 : variance.** $V(X_m) = m \times \dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{m}{4}$, et $V(aX + b) = a^2V(X)$ :

  $$
  V(S_m) = 2^2 \times \frac{m}{4} = m.
  $$

  **Conclusion.** En moyenne, le pion reste autour de l’origine. Mais son écart-type $\sqrt{m}$ grandit avec le nombre d’étapes : sa position est de plus en plus dispersée.

  > **3. Démarche.** $2X_m$ est pair.

  **Étape 1 : parité.** $S_m = 2X_m - m$, donc $S_m + m = 2X_m$ est pair. Deux entiers dont la somme est paire ont la même parité.

  **Étape 2 : retour à l’origine.** Si $S_m = 0$, alors $S_m$ est pair, donc $m$ est pair.

  **Conclusion.** $S_m$ et $m$ ont la même parité : un retour à l’origine n’est possible qu’après un nombre pair d’étapes.

  > **4. Démarche.** Le pion est à l’origine après $2n$ étapes s’il a fait autant d’avancées que de reculs, c’est-à-dire $n$ « pile ».

  **Étape 1 : traduction.** Après $2n$ étapes, $S_{2n} = 0 \iff 2X_{2n} - 2n = 0 \iff X_{2n} = n$.

  **Étape 2 : loi binomiale.**

  $$
  \begin{aligned}
  u_n &= P(X_{2n} = n) \\
  &= \binom{2n}{n}\left(\frac{1}{2}\right)^n\left(\frac{1}{2}\right)^n \\
  &= \frac{1}{2^{2n}}\binom{2n}{n} \\
  &= \frac{1}{4^n}\binom{2n}{n}.
  \end{aligned}
  $$

  **Étape 3 : valeurs.**

  $$
  \begin{aligned}
  u_1 &= \frac{1}{4}\binom{2}{1} = \frac{2}{4} = 0{,}5 \\
  u_2 &= \frac{1}{16}\binom{4}{2} = \frac{6}{16} = 0{,}375 \\
  u_5 &= \frac{1}{1\,024}\binom{10}{5} = \frac{252}{1\,024} \approx 0{,}246
  \end{aligned}
  $$

  > **5. Démarche.** On écrit le quotient avec des factorielles et on simplifie.

  **Étape 1 : factorielles.** $\dbinom{2n}{n} = \dfrac{(2n)!}{(n!)^2}$ et $\dbinom{2n + 2}{n + 1} = \dfrac{(2n + 2)!}{\big((n + 1)!\big)^2}$. De plus, $\dfrac{4^n}{4^{n+1}} = \dfrac{1}{4}$.

  **Étape 2 : quotient.** On utilise $(2n + 2)! = (2n + 2)(2n + 1) \times (2n)!$ et $(n + 1)! = (n + 1) \times n!$ :

  $$
  \begin{aligned}
  \frac{u_{n+1}}{u_n} &= \frac{1}{4} \times \frac{(2n + 2)(2n + 1)}{(n + 1)^2} \\
  &= \frac{2(n + 1)(2n + 1)}{4(n + 1)^2} \\
  &= \frac{2n + 1}{2(n + 1)} \\
  &= \frac{2n + 1}{2n + 2}.
  \end{aligned}
  $$

  **Étape 3 : sens de variation.** Ce quotient est strictement inférieur à $1$, et $u_n > 0$, donc $u_{n+1} < u_n$.

  **Conclusion.** La suite $(u_n)$ est strictement décroissante.

  > **6. Démarche.** Récurrence : on relie $(2n + 3)u_{n+1}^2$ à $(2n + 1)u_n^2$ grâce à la question 5.

  **Étape 1 : inégalité préliminaire.**

  $$
  \begin{aligned}
  (2n + 1)(2n + 3) &= 4n^2 + 8n + 3 \\
  (2n + 2)^2 &= 4n^2 + 8n + 4
  \end{aligned}
  $$

  Donc $(2n + 1)(2n + 3) \leq (2n + 2)^2$.

  **Étape 2 : initialisation.** Pour $n = 1$ : $(2 \times 1 + 1)u_1^2 = 3 \times 0{,}25 = 0{,}75 \leq 1$. C’est vrai.

  **Étape 3 : hérédité.** On suppose que $(2n + 1)u_n^2 \leq 1$ pour un certain $n \geq 1$. On veut montrer que $(2n + 3)u_{n+1}^2 \leq 1$. D’après la question 5, $u_{n+1} = u_n \times \dfrac{2n + 1}{2n + 2}$, donc :

  $$
  \begin{aligned}
  & (2n + 3)u_{n+1}^2 \\
  =\ & (2n + 3)\,u_n^2 \times \frac{(2n + 1)^2}{(2n + 2)^2} \\
  =\ & (2n + 1)u_n^2 \times \frac{(2n + 1)(2n + 3)}{(2n + 2)^2}.
  \end{aligned}
  $$

  Le premier facteur est inférieur ou égal à $1$ (hypothèse de récurrence), le second aussi (étape 1). Leur produit est donc inférieur ou égal à $1$.

  **Conclusion.** Pour tout $n \geq 1$, $(2n + 1)u_n^2 \leq 1$.

  > **7. Démarche.** On en tire une majoration de $u_n$ (positif) qui tend vers $0$, puis on applique les gendarmes.

  **Étape 1 : majoration de $u_n$.** $u_n^2 \leq \dfrac{1}{2n + 1}$ et $u_n > 0$, donc :

  $$
  0 < u_n \leq \frac{1}{\sqrt{2n + 1}}.
  $$

  **Étape 2 : limite.** $\dfrac{1}{\sqrt{2n + 1}}$ tend vers $0$. D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} u_n = 0$.

  **Étape 3 : cas $n = 50$.**

  $$
  u_{50} \leq \frac{1}{\sqrt{101}} < \frac{1}{\sqrt{100}} = 0{,}1.
  $$

  **Conclusion.** $(u_n)$ tend vers $0$ et $u_{50} < 0{,}1$. Après $100$ lancers, il y a moins de $10$ % de chances d’avoir exactement autant de « pile » que de « face », même si $50$ est la valeur la plus probable de $X_{100}$. (Le calcul direct donne $u_{50} \approx 0{,}080$.)

  > **8. Démarche.** Même récurrence, avec l’inégalité inverse $(2n + 1)^2 \geq 4n(n + 1)$.

  **Étape 1 : inégalité préliminaire.** $(2n + 1)^2 = 4n^2 + 4n + 1 \geq 4n^2 + 4n = 4n(n + 1)$.

  **Étape 2 : initialisation.** Pour $n = 1$ : $4 \times 1 \times u_1^2 = 4 \times 0{,}25 = 1 \geq 1$. C’est vrai.

  **Étape 3 : hérédité.** On suppose que $4n\,u_n^2 \geq 1$ pour un certain $n \geq 1$. Comme $(2n + 2)^2 = 4(n + 1)^2$ :

  $$
  \begin{aligned}
  4(n + 1)u_{n+1}^2 &= 4(n + 1)\,u_n^2 \times \frac{(2n + 1)^2}{4(n + 1)^2} \\
  &= u_n^2 \times \frac{(2n + 1)^2}{n + 1} \\
  &= 4n\,u_n^2 \times \frac{(2n + 1)^2}{4n(n + 1)}.
  \end{aligned}
  $$

  Les deux facteurs sont supérieurs ou égaux à $1$, donc leur produit aussi. La propriété est vraie pour tout $n \geq 1$.

  **Étape 4 : encadrement.** $u_n^2 \geq \dfrac{1}{4n}$ et $u_n > 0$, donc $u_n \geq \dfrac{1}{2\sqrt{n}}$.

  **Conclusion.** Pour tout $n \geq 1$ :

  $$
  \frac{1}{2\sqrt{n}} \leq u_n \leq \frac{1}{\sqrt{2n + 1}}.
  $$

  $u_n$ tend vers $0$, mais lentement, à peu près comme $\dfrac{1}{\sqrt{n}}$.

  **À retenir.** Une marche aléatoire se ramène à une loi binomiale : la position est une fonction affine du nombre de succès. L’étude d’une probabilité qui dépend de $n$ mobilise les suites : quotient de termes consécutifs pour les variations, récurrence pour les encadrements.
---
