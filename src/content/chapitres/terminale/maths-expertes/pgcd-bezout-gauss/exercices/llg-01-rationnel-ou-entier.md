---
titre: Rationnel ou entier, jamais entre les deux
type: llg
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - pgcd-bezout-gauss
  - Fonctions sinus et cosinus (Terminale)
ordre: 1
enonce: |
  On dit qu’un polynôme est **unitaire** si le coefficient de son terme de plus haut degré vaut $1$. Par exemple, $x^3 - 5x + 2$ est unitaire.

  1. Soit $P$ un polynôme unitaire de degré $n \geq 1$, à coefficients entiers. Montrer que toute racine rationnelle de $P$ est un entier.
  2. Soit $a$ un entier naturel, $n \geq 2$ un entier et $r$ le réel positif tel que $r^n = a$. Montrer que $r$ est soit un entier, soit un nombre irrationnel.
  3. Montrer que $\sqrt{2} + \sqrt{5}$ est irrationnel.
  4. Déterminer tous les nombres rationnels $x$ non nuls tels que $x + \dfrac{1}{x}$ soit un entier.
  5. On rappelle que $\cos\bigl((n + 1)\theta\bigr) + \cos\bigl((n - 1)\theta\bigr) = 2\cos\theta\cos(n\theta)$.
     - **a.** Montrer que, pour tout entier $n \geq 1$, il existe un polynôme $P_n$ unitaire, de degré $n$ et à coefficients entiers, tel que $2\cos(n\theta) = P_n(2\cos\theta)$ pour tout réel $\theta$.
     - **b.** Soit $r$ un nombre rationnel et $\theta = r\pi$. On suppose que $\cos\theta$ est rationnel. Quelles sont les valeurs possibles de $\cos\theta$ ?
indices:
  - |
    Piste générale : pour 1, écris la racine sous forme irréductible $\dfrac{p}{q}$, multiplie par $q^n$ et utilise le théorème de Gauss pour montrer que $q = 1$. Toutes les questions suivantes se ramènent à celle-ci : il suffit de trouver un polynôme unitaire à coefficients entiers.
  - |
    Plus précis : pour 3, pose $r = \sqrt{2} + \sqrt{5}$, isole la racine dans $r^2$ et élève encore au carré. Pour 5.b, avec $\theta = \dfrac{2\pi p}{q}$, que vaut $2\cos(q\theta)$ ? Le nombre $2\cos\theta$ est alors racine d’un polynôme unitaire.
correction: |
  > **1. Démarche.** On remplace par une fraction irréductible et on chasse les dénominateurs. Tous les termes sauf un contiennent le facteur $q$ : le théorème de Gauss conclut.

  On écrit $P(x) = x^n + a_{n-1}x^{n-1} + \cdots + a_1x + a_0$, avec des coefficients entiers. Soit $\dfrac{p}{q}$ une racine, avec $q \geq 1$ et $p$ et $q$ premiers entre eux. En multipliant $P\left(\dfrac{p}{q}\right) = 0$ par $q^n$ :

  $$
  p^n = -q\left(a_{n-1}p^{n-1} + a_{n-2}p^{n-2}q + \cdots + a_0q^{n-1}\right).
  $$

  Donc $q$ divise $p^n = p \times p^{n-1}$. Comme $q$ est premier avec $p$, le théorème de Gauss montre que $q$ divise $p^{n-1}$. En recommençant, $q$ divise $p^{n-2}$, …, puis $q$ divise $p$. Alors $q$ divise à la fois $p$ et $q$, qui sont premiers entre eux : $q = 1$. La racine $\dfrac{p}{q} = p$ est un entier.

  > **2. Démarche.** $r$ est racine d’un polynôme unitaire très simple.

  $r$ est racine de $x^n - a$, qui est unitaire et à coefficients entiers. D’après la question 1, si $r$ est rationnel, alors $r$ est un entier. Donc $r$ est soit un entier, soit irrationnel.

  Par exemple, $\sqrt{7}$ est irrationnel, car $2^2 < 7 < 3^2$ : ce n’est pas un entier.

  > **3. Démarche.** On élimine les racines carrées par deux élévations au carré, pour trouver un polynôme unitaire à coefficients entiers. Il reste à vérifier que le nombre n’est pas un entier.

  Soit $r = \sqrt{2} + \sqrt{5}$. Alors $r^2 = 7 + 2\sqrt{10}$, donc $(r^2 - 7)^2 = 40$, c’est-à-dire

  $$
  r^4 - 14r^2 + 9 = 0.
  $$

  $r$ est racine d’un polynôme unitaire à coefficients entiers. D’après la question 1, s’il était rationnel, ce serait un entier. Or $1{,}4 < \sqrt{2} < 1{,}5$ et $2{,}2 < \sqrt{5} < 2{,}3$, donc $3{,}6 < r < 3{,}8$ : $r$ n’est pas un entier. Il est donc irrationnel.

  > **4. Démarche.** On transforme la condition en équation du second degré, à coefficients entiers et unitaire.

  Soit $x$ un rationnel non nul tel que $x + \dfrac{1}{x} = k$, avec $k$ entier. En multipliant par $x$ : $x^2 - kx + 1 = 0$. D’après la question 1, $x$ est un entier. L’égalité s’écrit aussi $x(k - x) = 1$, donc $x$ divise $1$ : $x = 1$ ou $x = -1$.

  Réciproquement, $1 + 1 = 2$ et $-1 - 1 = -2$ sont des entiers. Les solutions sont $1$ et $-1$.

  > **5.a. Démarche.** L’égalité rappelée relie trois rangs consécutifs : on fait une récurrence sur deux rangs à la fois.

  En multipliant l’égalité rappelée par $2$ :

  $$
  2\cos\bigl((n + 1)\theta\bigr) = (2\cos\theta) \times \bigl(2\cos(n\theta)\bigr) - 2\cos\bigl((n - 1)\theta\bigr).
  $$

  **Initialisation.** $P_1(x) = x$ convient. Pour $n = 2$, l’égalité ci-dessus avec $n = 1$ donne $2\cos(2\theta) = (2\cos\theta)^2 - 2$, donc $P_2(x) = x^2 - 2$ convient.

  **Hérédité.** Soit $n \geq 2$ tel que $P_{n-1}$ et $P_n$ existent. On pose $P_{n+1}(x) = x\,P_n(x) - P_{n-1}(x)$. Ses coefficients sont entiers. Le polynôme $x\,P_n(x)$ est unitaire de degré $n + 1$ et $P_{n-1}$ est de degré $n - 1$ : le terme de plus haut degré de $P_{n+1}$ est $x^{n+1}$. Enfin, $P_{n+1}(2\cos\theta) = 2\cos\bigl((n + 1)\theta\bigr)$ pour tout réel $\theta$.

  **Conclusion.** Un tel polynôme $P_n$ existe pour tout $n \geq 1$. Par exemple, $P_3(x) = x^3 - 3x$.

  > **5.b. Démarche.** Un multiple entier de $\theta$ est un multiple de $2\pi$ : $2\cos\theta$ est alors racine d’un polynôme unitaire. S’il est rationnel, c’est un entier, et un cosinus est compris entre $-1$ et $1$.

  On écrit $r = \dfrac{p}{s}$ avec $p$ et $s$ entiers, $s \geq 1$. Alors $2s\theta = 2p\pi$, donc $\cos(2s\theta) = 1$. D’après la question 5.a avec $n = 2s$ :

  $$
  P_{2s}(2\cos\theta) - 2 = 0.
  $$

  Le nombre $2\cos\theta$ est racine du polynôme $P_{2s} - 2$, unitaire et à coefficients entiers. Comme $\cos\theta$ est rationnel, $2\cos\theta$ l’est aussi : d’après la question 1, c’est un entier. Or $-2 \leq 2\cos\theta \leq 2$, donc $2\cos\theta \in \{-2\,;\,-1\,;\,0\,;\,1\,;\,2\}$, et

  $$
  \cos\theta \in \left\{-1\,;\,-\frac{1}{2}\,;\,0\,;\,\frac{1}{2}\,;\,1\right\}.
  $$

  Ces cinq valeurs sont atteintes, pour $\theta = \pi$, $\dfrac{2\pi}{3}$, $\dfrac{\pi}{2}$, $\dfrac{\pi}{3}$ et $0$.

  Autrement dit, les seuls angles « simples » dont le cosinus est rationnel sont ceux que l’on apprend par cœur : $\cos\dfrac{\pi}{5}$, $\cos\dfrac{\pi}{7}$ ou $\cos 1°$ sont irrationnels.

  **À retenir.** Pour prouver qu’un nombre est irrationnel, on montre qu’il est racine d’un polynôme unitaire à coefficients entiers, puis qu’il n’est pas entier. Une seule application du théorème de Gauss règle ainsi une infinité de cas.
---
