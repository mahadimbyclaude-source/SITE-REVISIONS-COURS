---
titre: Intégrales des puissances du logarithme
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - calcul-integral
  - suites
  - logarithme
ordre: 5

enonce: |
  Pour tout entier naturel $n$, on pose

  $$
  I_n = \int_1^{\mathrm{e}} (\ln x)^n\,\mathrm{d}x,
  $$

  avec la convention $(\ln x)^0 = 1$.

  1. Calculer $I_0$ et $I_1$.
  2. À l’aide d’une intégration par parties, montrer que, pour tout entier naturel $n$,
     $$
     I_{n+1} = \mathrm{e} - (n + 1)\,I_n.
     $$
  3. En déduire les valeurs exactes de $I_2$ et $I_3$.
  4. Montrer que la suite $(I_n)$ est positive et décroissante. En déduire qu’elle converge.
  5. Montrer que, pour tout entier naturel $n$, $I_n \leq \dfrac{\mathrm{e}}{n + 1}$. En déduire la limite de $(I_n)$.
  6. Déterminer $\lim\limits_{n \to +\infty} n\,I_n$.
  7. Un élève programme la relation de la question 2 en partant de la valeur approchée de $I_0$ donnée par l’ordinateur (exacte à environ $10^{-16}$ près). Il obtient $I_{25} \approx 8,2 \times 10^{8}$.
     1. Pourquoi ce résultat est-il absurde ?
     2. On note $\varepsilon$ l’erreur commise sur $I_0$, et on suppose les calculs suivants exacts. Montrer que l’erreur sur $I_n$ vaut $(-1)^n\,n!\,\varepsilon$, où $n! = 1 \times 2 \times \dots \times n$. Expliquer alors le résultat obtenu, sachant que $25! \approx 1,6 \times 10^{25}$.

indices:
  - |
    Question 1 : pour $I_1$, intégration par parties avec $u(x) = \ln x$ et $v'(x) = 1$. Question 2 : même idée avec $u(x) = (\ln x)^{n+1}$, dont la dérivée est $(n + 1)(\ln x)^n \times \dfrac{1}{x}$.
  - |
    Question 4 : sur $\interff{1}{\mathrm{e}}$, $0 \leq \ln x \leq 1$, donc $(\ln x)^{n+1} \leq (\ln x)^n$. Question 5 : la relation de la question 2 donne $(n + 1)I_n = \mathrm{e} - I_{n+1}$, et $I_{n+1} \geq 0$. Question 7 : si $J_n$ est la valeur calculée, $J_{n+1} - I_{n+1} = -(n + 1)(J_n - I_n)$.

correction: |
  > **1. Démarche.** $I_0$ est l’intégrale de la constante $1$. Pour $I_1$, on intègre le logarithme par parties, en l’écrivant $\ln x \times 1$.

  $I_0 = \displaystyle\int_1^{\mathrm{e}} 1\,\mathrm{d}x = \mathrm{e} - 1$.

  Avec $u(x) = \ln x$, $u'(x) = \dfrac{1}{x}$, $v'(x) = 1$, $v(x) = x$ :

  $$
  I_1 = \Big[x\ln x\Big]_1^{\mathrm{e}} - \int_1^{\mathrm{e}} 1\,\mathrm{d}x = \mathrm{e} - (\mathrm{e} - 1) = 1.
  $$

  > **2. Démarche.** On dérive la puissance du logarithme (dérivée de $u^{n+1}$ : $(n + 1)u'u^n$) et on intègre $1$ en $x$. Le $x$ de $v$ se simplifie avec le $\dfrac{1}{x}$ de $u'$, et on retrouve $I_n$.

  $u(x) = (\ln x)^{n+1}$, $u'(x) = (n + 1)\,\dfrac{1}{x}(\ln x)^n$, $v'(x) = 1$, $v(x) = x$ :

  $$
  I_{n+1} = \Big[x(\ln x)^{n+1}\Big]_1^{\mathrm{e}} - \int_1^{\mathrm{e}} x \times (n + 1)\frac{1}{x}(\ln x)^n\,\mathrm{d}x = \mathrm{e} \times 1 - 1 \times 0 - (n + 1)I_n.
  $$

  Donc $I_{n+1} = \mathrm{e} - (n + 1)I_n$.

  > **3. Démarche.** On applique la relation avec $n = 1$, puis $n = 2$.

  $I_2 = \mathrm{e} - 2I_1 = \mathrm{e} - 2$, puis $I_3 = \mathrm{e} - 3I_2 = \mathrm{e} - 3\mathrm{e} + 6 = 6 - 2\mathrm{e} \approx 0,56$.

  > **4. Démarche.** On compare les fonctions intégrées sur $\interff{1}{\mathrm{e}}$, où le logarithme est compris entre $0$ et $1$ : multiplier par un nombre de $\interff{0}{1}$ fait diminuer.

  Pour $x \in \interff{1}{\mathrm{e}}$, $0 \leq \ln x \leq 1$. Donc $(\ln x)^n \geq 0$, et $(\ln x)^{n+1} = \ln x \times (\ln x)^n \leq (\ln x)^n$. Les bornes étant dans l’ordre $1 \leq \mathrm{e}$, la positivité et la croissance de l’intégrale donnent $I_n \geq 0$ et $I_{n+1} \leq I_n$.

  La suite est décroissante et minorée par $0$ : elle converge.

  > **5. Démarche.** On isole $I_n$ dans la relation de récurrence et on utilise $I_{n+1} \geq 0$.

  $(n + 1)I_n = \mathrm{e} - I_{n+1} \leq \mathrm{e}$, donc $0 \leq I_n \leq \dfrac{\mathrm{e}}{n + 1}$. Comme $\dfrac{\mathrm{e}}{n + 1} \to 0$, le théorème des gendarmes donne $\lim\limits_{n \to +\infty} I_n = 0$.

  > **6. Démarche.** La relation $(n + 1)I_n = \mathrm{e} - I_{n+1}$ donne directement la limite de $(n + 1)I_n$ ; on passe ensuite à $n\,I_n$.

  $(n + 1)I_n = \mathrm{e} - I_{n+1} \to \mathrm{e} - 0 = \mathrm{e}$. Puis

  $$
  n\,I_n = (n + 1)I_n - I_n \to \mathrm{e} - 0 = \mathrm{e}.
  $$

  Ainsi, pour $n$ grand, $I_n \approx \dfrac{\mathrm{e}}{n}$.

  > **7.a. Démarche.** On confronte le résultat aux propriétés démontrées.

  D’après les questions 4 et 5, $0 \leq I_{25} \leq \dfrac{\mathrm{e}}{26} \approx 0,105$. Une valeur de l’ordre du milliard est donc absurde.

  > **7.b. Démarche.** On suit l’erreur d’une étape à la suivante : la valeur calculée vérifie la même relation que la valeur exacte, donc la différence est multipliée par $-(n + 1)$ à chaque étape.

  Notons $J_n$ la valeur calculée et $e_n = J_n - I_n$ l’erreur. Les deux suites vérifient la même relation, donc

  $$
  e_{n+1} = \big(\mathrm{e} - (n + 1)J_n\big) - \big(\mathrm{e} - (n + 1)I_n\big) = -(n + 1)\,e_n.
  $$

  Par récurrence, $e_n = (-1)^n\,n!\,\varepsilon$ : c’est vrai pour $n = 0$ ($e_0 = \varepsilon$), et si $e_n = (-1)^n n!\,\varepsilon$, alors $e_{n+1} = -(n + 1)(-1)^n n!\,\varepsilon = (-1)^{n+1}(n + 1)!\,\varepsilon$.

  Avec $|\varepsilon|$ de l’ordre de $10^{-16}$, l’erreur sur $I_{25}$ est de l’ordre de $25! \times 10^{-16} \approx 1,6 \times 10^{9}$ : c’est l’ordre de grandeur du résultat obtenu, énorme devant la vraie valeur ($I_{25} \approx 0,1$). La petite erreur d’arrondi initiale a été multipliée par $25!$.

  **À retenir.** Une intégration par parties sur $(\ln x)^{n+1} \times 1$ donne une relation de récurrence entre $I_{n+1}$ et $I_n$. Positivité et croissance de l’intégrale donnent le sens de variation et un encadrement. Une relation de récurrence peut être mathématiquement juste mais numériquement instable.
---
