---
titre: Ce qu’une limite interdit
type: llg
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - limites-fonctions
  - suites
ordre: 1
enonce: |
  1. Soit $f$ une fonction définie sur $\R$, périodique, qui admet une limite finie en $+\infty$. Montrer que $f$ est constante.
  2. En déduire que la fonction sinus n’a pas de limite finie en $+\infty$. La fonction $x \mapsto x\sin x$ a-t-elle une limite, finie ou infinie, en $+\infty$ ?
  3. Montrer qu’il n’existe pas de fonction polynôme $P$ et de réel $A$ tels que $P(x) = \cos x$ pour tout $x \geq A$.
  4. Montrer qu’il n’existe pas de fonctions polynômes $P$ et $Q$ et de réel $A$ tels que, pour tout $x \geq A$, $Q(x) \neq 0$ et $\mathrm{e}^x = \dfrac{P(x)}{Q(x)}$.
  5. Soit $g$ une fonction **croissante** sur $\R$ et $\ell$ un réel. On suppose que la suite $\bigl(g(n)\bigr)$ converge vers $\ell$. Montrer que $\lim\limits_{x \to +\infty} g(x) = \ell$. Le résultat reste-t-il vrai si $g$ n’est pas croissante ?
indices:
  - |
    Piste générale : presque toutes ces questions se traitent par l’absurde, en choisissant une suite $(x_n)$ qui tend vers $+\infty$ et sur laquelle on sait tout calculer.
  - |
    Plus précis : pour 1, fixe un réel $x$ et regarde les nombres $f(x + nT)$. Pour 4, compare les deux membres de $\mathrm{e}^x\,Q(x) = P(x)$ après avoir divisé par une puissance de $x$ assez grande. Pour 5, encadre $g(x)$ avec $g(n)$ et $g(n + 1)$, où $n$ est la partie entière de $x$.
correction: |
  > **1. Démarche.** Une fonction périodique revient sans cesse aux mêmes valeurs. Si elle a une limite, chacune de ses valeurs doit être égale à cette limite.

  Soit $T > 0$ une période de $f$ et $\ell$ sa limite en $+\infty$. Soit $x$ un réel quelconque, **fixé**. Pour tout entier naturel $n$, $f(x + nT) = f(x)$.

  Quand $n$ tend vers $+\infty$, $x + nT$ tend vers $+\infty$, donc $f(x + nT)$ tend vers $\ell$ par composition. Mais la suite $\bigl(f(x + nT)\bigr)$ est constante, égale à $f(x)$ : sa limite est $f(x)$. Par unicité de la limite, $f(x) = \ell$. C’est vrai pour tout réel $x$ : $f$ est constante.

  > **2. Démarche.** La première partie est la contraposée de la question 1. Pour $x\sin x$, on trouve deux suites qui tendent vers $+\infty$ et donnent deux comportements différents.

  La fonction sinus est périodique et n’est pas constante ($\sin 0 = 0$ et $\sin\dfrac{\pi}{2} = 1$) : d’après la question 1, elle n’a pas de limite finie en $+\infty$.

  Soit $h(x) = x\sin x$. Supposons que $h$ ait une limite $L$, finie ou infinie, en $+\infty$.

  - Avec $x_n = n\pi$, qui tend vers $+\infty$ : $h(x_n) = n\pi\sin(n\pi) = 0$, donc $L = 0$.
  - Avec $y_n = \dfrac{\pi}{2} + 2n\pi$, qui tend vers $+\infty$ : $h(y_n) = y_n \times 1 = y_n$, donc $L = +\infty$.

  C’est contradictoire : $h$ n’a aucune limite en $+\infty$.

  > **3. Démarche.** Un polynôme a toujours une limite en $+\infty$, que l’on connaît. On examine les cas possibles.

  Supposons que $P(x) = \cos x$ pour tout $x \geq A$.

  - Si $P$ n’est pas constant, sa limite en $+\infty$ est celle de son terme de plus haut degré : $+\infty$ ou $-\infty$. Or $-1 \leq \cos x \leq 1$ pour tout $x \geq A$ : c’est impossible.
  - Si $P$ est constant, alors $\cos$ est constante sur $\interfo{A}{+\infty}$. C’est faux : pour $n$ entier assez grand, $2n\pi \geq A$, avec $\cos(2n\pi) = 1$ et $\cos(2n\pi + \pi) = -1$.

  Il n’existe donc pas de tel polynôme.

  > **4. Démarche.** L’exponentielle l’emporte sur toutes les puissances de $x$. On écrit l’égalité sans quotient, puis on divise par une puissance de $x$ choisie pour que le membre de droite tende vers $0$.

  Supposons que $\mathrm{e}^x\,Q(x) = P(x)$ pour tout $x \geq A$, avec $Q(x) \neq 0$. On note $q$ le degré de $Q$ et $b$ son coefficient dominant ($b \neq 0$), et $p$ le degré de $P$ (qui n’est pas nul, car $\mathrm{e}^x\,Q(x) \neq 0$). Pour $x \geq A$ et $x > 0$, on divise par $x^{p + q + 1}$ :

  $$
  \frac{\mathrm{e}^x}{x^{p + 1}} \times \frac{Q(x)}{x^q} = \frac{P(x)}{x^p} \times \frac{1}{x^{q + 1}}.
  $$

  On étudie chaque membre quand $x$ tend vers $+\infty$.

  - **À droite**, $\dfrac{P(x)}{x^p}$ tend vers le coefficient dominant de $P$ et $\dfrac{1}{x^{q + 1}}$ tend vers $0$ : le produit tend vers $0$.
  - **À gauche**, $\dfrac{\mathrm{e}^x}{x^{p + 1}}$ tend vers $+\infty$ par croissances comparées et $\dfrac{Q(x)}{x^q}$ tend vers $b \neq 0$ : le produit tend vers $+\infty$ ou $-\infty$, selon le signe de $b$.

  Les deux membres sont égaux et ont des limites différentes : c’est une contradiction. L’exponentielle ne coïncide donc avec aucune fraction de polynômes, même seulement pour les grandes valeurs de $x$.

  > **5. Démarche.** Entre deux entiers consécutifs, une fonction croissante reste entre ses valeurs en ces entiers. On encadre, puis on utilise les gendarmes.

  Pour tout réel $x \geq 0$, on note $n$ la partie entière de $x$ : $n \leq x < n + 1$. Comme $g$ est croissante, $g(n) \leq g(x) \leq g(n + 1)$.

  Soit $I$ un intervalle ouvert contenant $\ell$. La suite $\bigl(g(n)\bigr)$ converge vers $\ell$ : il existe un entier $N$ tel que $g(n) \in I$ pour tout $n \geq N$. Soit $x \geq N$. Sa partie entière $n$ vérifie $n \geq N$, donc $g(n)$ et $g(n + 1)$ appartiennent à $I$. Comme $g(x)$ est compris entre ces deux nombres, $g(x) \in I$.

  Donc $\lim\limits_{x \to +\infty} g(x) = \ell$.

  **Sans la croissance**, le résultat est faux : la fonction $g : x \mapsto \sin(2\pi x)$ vérifie $g(n) = 0$ pour tout entier $n$, donc $\bigl(g(n)\bigr)$ converge vers $0$. Mais $g$ est périodique et non constante : d’après la question 1, elle n’a pas de limite finie en $+\infty$.

  **À retenir.** Pour montrer qu’une fonction n’a **pas** de limite, on trouve deux suites qui tendent vers $+\infty$ et le long desquelles la fonction se comporte différemment. Une seule suite ne suffit jamais à prouver qu’une limite existe, sauf avec une hypothèse supplémentaire comme la monotonie.
---
