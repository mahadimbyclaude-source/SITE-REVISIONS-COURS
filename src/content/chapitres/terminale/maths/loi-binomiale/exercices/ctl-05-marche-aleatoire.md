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

  Les $m$ lancers sont identiques, indépendants, et le succès « pile » a la probabilité $\dfrac{1}{2}$ : $X_m$ suit $\mathcal{B}\left(m\,;\,\dfrac{1}{2}\right)$. Le pion avance $X_m$ fois et recule $m - X_m$ fois, donc $S_m = X_m - (m - X_m) = 2X_m - m$.

  > **2. Démarche.** $S_m$ est une fonction affine de $X_m$.

  $E(S_m) = 2 \times \dfrac{m}{2} - m = 0$ et $V(S_m) = 4V(X_m) = 4 \times m \times \dfrac{1}{4} = m$. En moyenne, le pion reste autour de l’origine, mais sa dispersion augmente : l’écart-type $\sqrt{m}$ grandit avec le nombre d’étapes.

  > **3. Démarche.** $2X_m$ est pair.

  $S_m - m = 2X_m - 2m$ est pair, donc $S_m$ et $m$ ont la même parité. Si $S_m = 0$ (pair), alors $m$ est pair.

  > **4. Démarche.** Le pion est à l’origine après $2n$ étapes s’il a fait autant d’avancées que de reculs, c’est-à-dire $n$ « pile ».

  $u_n = P(X_{2n} = n) = \dbinom{2n}{n}\left(\dfrac{1}{2}\right)^n\left(\dfrac{1}{2}\right)^n = \dfrac{1}{4^n}\dbinom{2n}{n}$.

  $u_1 = \dfrac{2}{4} = 0,5$ ; $u_2 = \dfrac{6}{16} = 0,375$ ; $u_5 = \dfrac{252}{1\,024} \approx 0,246$.

  > **5. Démarche.** On écrit le quotient avec des factorielles et on simplifie.

  $$
  \frac{u_{n+1}}{u_n} = \frac{1}{4} \times \frac{(2n + 2)!}{(n + 1)!^2} \times \frac{n!^2}{(2n)!} = \frac{1}{4} \times \frac{(2n + 2)(2n + 1)}{(n + 1)^2} = \frac{2(n + 1)(2n + 1)}{4(n + 1)^2} = \frac{2n + 1}{2n + 2}.
  $$

  Ce quotient est strictement inférieur à $1$ et $u_n > 0$, donc $u_{n+1} < u_n$ : la suite $(u_n)$ est strictement décroissante.

  > **6. Démarche.** Récurrence : on relie $(2n + 3)u_{n+1}^2$ à $(2n + 1)u_n^2$ grâce à la question 5.

  *Inégalité préliminaire* : $(2n + 1)(2n + 3) = 4n^2 + 8n + 3 \leq 4n^2 + 8n + 4 = (2n + 2)^2$.

  *Initialisation* : pour $n = 1$, $3u_1^2 = 3 \times 0,25 = 0,75 \leq 1$.

  *Hérédité* : supposons $(2n + 1)u_n^2 \leq 1$ pour un entier $n \geq 1$. D’après la question 5,

  $$
  (2n + 3)u_{n+1}^2 = (2n + 3)u_n^2\,\frac{(2n + 1)^2}{(2n + 2)^2} = (2n + 1)u_n^2 \times \frac{(2n + 1)(2n + 3)}{(2n + 2)^2} \leq 1 \times 1 = 1.
  $$

  *Conclusion* : pour tout $n \geq 1$, $(2n + 1)u_n^2 \leq 1$.

  > **7. Démarche.** On en tire une majoration de $u_n$ (positif) qui tend vers $0$, puis on applique les gendarmes.

  $0 < u_n \leq \dfrac{1}{\sqrt{2n + 1}}$, et $\dfrac{1}{\sqrt{2n + 1}} \to 0$ : par le théorème des gendarmes, $\lim\limits_{n \to +\infty} u_n = 0$. Pour $n = 50$ : $u_{50} \leq \dfrac{1}{\sqrt{101}} < \dfrac{1}{\sqrt{100}} = 0,1$.

  Interprétation : après $100$ lancers, il y a moins de $10$ % de chances d’avoir exactement autant de « pile » que de « face », même si $50$ est la valeur la plus probable de $X_{100}$. (Le calcul direct donne $u_{50} = \dfrac{1}{4^{50}}\dbinom{100}{50} \approx 0,080$.)

  > **8. Démarche.** Même récurrence, avec l’inégalité inverse $(2n + 1)^2 \geq 4n(n + 1)$.

  *Initialisation* : $4 \times 1 \times u_1^2 = 4 \times 0,25 = 1 \geq 1$.

  *Hérédité* : si $4n\,u_n^2 \geq 1$, alors

  $$
  4(n + 1)u_{n+1}^2 = 4(n + 1)u_n^2\,\frac{(2n + 1)^2}{4(n + 1)^2} = 4n\,u_n^2 \times \frac{(2n + 1)^2}{4n(n + 1)} \geq 1,
  $$

  car $(2n + 1)^2 = 4n^2 + 4n + 1 \geq 4n^2 + 4n = 4n(n + 1)$.

  On obtient l’encadrement $\dfrac{1}{2\sqrt{n}} \leq u_n \leq \dfrac{1}{\sqrt{2n + 1}}$ : $u_n$ tend vers $0$, mais lentement, à peu près comme $\dfrac{1}{\sqrt{n}}$.

  **À retenir.** Une marche aléatoire se ramène à une loi binomiale : la position est une fonction affine du nombre de succès. L’étude d’une probabilité qui dépend de $n$ mobilise les suites : quotient de termes consécutifs pour les variations, récurrence pour les encadrements.
---
