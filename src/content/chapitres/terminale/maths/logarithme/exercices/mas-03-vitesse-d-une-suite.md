---
titre: Une suite qui tend vers 0, mais à quelle vitesse ?
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - logarithme
  - suites
  - limites-fonctions
  - continuite
ordre: 3
enonce: |
  On considère la suite $(u_n)$ définie par $u_0 = 1$ et, pour tout $n \in \N$, $u_{n+1} = \ln(1 + u_n)$. On va montrer qu’elle tend vers $0$, puis que $u_n$ est « à peu près $\dfrac{2}{n}$ » quand $n$ est grand.

  **Partie A. Trois inégalités**

  1. Montrer que, pour tout réel $x \geq 0$ : $\dfrac{x}{1 + x} \leq \ln(1 + x) \leq x$, et que $\ln(1 + x) < x$ si $x > 0$.
  2. Montrer que, pour tout réel $x \geq 0$ : $\ln(1 + x) \geq \dfrac{2x}{2 + x}$.
  3. Montrer que, pour tout réel $x \geq 0$ : $\ln(1 + x) \leq x - \dfrac{x^2}{2} + \dfrac{x^3}{3}$.

  **Partie B. La limite**

  4. Montrer que $0 < u_n \leq 1$ pour tout $n \in \N$, puis que la suite $(u_n)$ est décroissante.
  5. En déduire que $(u_n)$ converge, et déterminer sa limite.

  **Partie C. La vitesse de convergence**

  6. Montrer que, pour tout réel $x \in \interof{0}{1}$ :

     $$
     \frac{1}{2} - \frac{x}{3} \leq \frac{1}{\ln(1 + x)} - \frac{1}{x} \leq \frac{1}{2}.
     $$

  7. En déduire que $\dfrac{1}{u_{n+1}} - \dfrac{1}{u_n} \leq \dfrac{1}{2}$ pour tout $n$, puis que $u_n \geq \dfrac{2}{n + 2}$.
  8. Montrer de même que $\dfrac{1}{u_{n+1}} - \dfrac{1}{u_n} \geq \dfrac{1}{6}$, puis que $u_n \leq \dfrac{6}{n + 6}$. En déduire que, pour tout entier $k$ :

     $$
     \frac{1}{u_{k+1}} - \frac{1}{u_k} \geq \frac{1}{2} - \frac{2}{k + 6}.
     $$

  9. Montrer que, pour tout entier $j \geq 2$, $\dfrac{1}{j} \leq \ln j - \ln(j - 1)$. En déduire que, pour tout entier $n \geq 1$ :

     $$
     \frac{1}{6} + \cdots + \frac{1}{n + 5} \leq \ln\left(\frac{n + 5}{5}\right).
     $$

  10. Montrer que, pour tout entier $n \geq 1$ :

      $$
      \begin{aligned}
      & \frac{2n}{n + 2} \leq n\,u_n, \\
      & n\,u_n \leq \frac{n}{1 + \dfrac{n}{2} - 2\ln\left(\dfrac{n + 5}{5}\right)},
      \end{aligned}
      $$

      en justifiant que le dénominateur de droite est strictement positif. En déduire $\lim\limits_{n \to +\infty} n\,u_n$. Vérifier avec $u_{1\,000} \approx 0{,}0020001$.
indices:
  - |
    Piste générale : chaque inégalité de la partie A s’obtient en étudiant la différence des deux membres, nulle en $0$. Dans la partie C, on étudie $\dfrac{1}{u_n}$ plutôt que $u_n$ : la question 6 dit que $\dfrac{1}{u_n}$ augmente d’à peu près $\dfrac{1}{2}$ à chaque rang, et une somme d’écarts consécutifs se télescope.
  - |
    Plus précis : en 1, applique $\ln X \leq X - 1$ à $X = 1 + x$ puis à $X = \dfrac{1}{1 + x}$. En 6, à gauche, écris $x - \dfrac{x^2}{2} + \dfrac{x^3}{3} = x\,D(x)$ et montre que $0 < D(x) \leq 1$ sur $\interof{0}{1}$. En 7, additionne les inégalités de $k = 0$ à $k = n - 1$. En 9, applique la question 1 à $x = \dfrac{1}{j - 1}$.
correction: |
  > **1. Démarche.** On utilise l’inégalité du cours $\ln X \leq X - 1$, deux fois, avec deux choix de $X$. Pour l’inégalité stricte, on étudie une fonction.

  Avec $X = 1 + x > 0$ : $\ln(1 + x) \leq x$. Avec $X = \dfrac{1}{1 + x} > 0$ : $-\ln(1 + x) \leq \dfrac{1}{1 + x} - 1 = -\dfrac{x}{1 + x}$, d’où $\ln(1 + x) \geq \dfrac{x}{1 + x}$.

  Soit $h(x) = x - \ln(1 + x)$ sur $\interfo{0}{+\infty}$. On a $h'(x) = 1 - \dfrac{1}{1 + x} = \dfrac{x}{1 + x} > 0$ pour $x > 0$ : $h$ est strictement croissante, et $h(0) = 0$. Donc $h(x) > 0$, c’est-à-dire $\ln(1 + x) < x$, pour tout $x > 0$.

  > **2. Démarche.** On étudie la différence $m(x) = \ln(1 + x) - \dfrac{2x}{2 + x}$ : sa dérivée se factorise en un carré.

  $$
  \begin{aligned}
  m'(x) &= \frac{1}{1 + x} - \frac{2(2 + x) - 2x}{(2 + x)^2} \\
  &= \frac{1}{1 + x} - \frac{4}{(2 + x)^2} \\
  &= \frac{(2 + x)^2 - 4(1 + x)}{(1 + x)(2 + x)^2} \\
  &= \frac{x^2}{(1 + x)(2 + x)^2}.
  \end{aligned}
  $$

  Donc $m'(x) \geq 0$ sur $\interfo{0}{+\infty}$ : $m$ est croissante, et $m(0) = 0$. Ainsi $m(x) \geq 0$ pour tout $x \geq 0$.

  > **3. Démarche.** Même méthode : la dérivée de la différence se simplifie grâce à l’identité $(1 - x + x^2)(1 + x) = 1 + x^3$.

  Soit $k(x) = x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \ln(1 + x)$. Alors :

  $$
  \begin{aligned}
  k'(x) &= 1 - x + x^2 - \frac{1}{1 + x} \\
  &= \frac{(1 - x + x^2)(1 + x) - 1}{1 + x} \\
  &= \frac{1 + x^3 - 1}{1 + x} \\
  &= \frac{x^3}{1 + x}.
  \end{aligned}
  $$

  Donc $k'(x) \geq 0$ sur $\interfo{0}{+\infty}$, $k$ est croissante et $k(0) = 0$ : $k(x) \geq 0$ pour tout $x \geq 0$.

  > **4. Démarche.** Une récurrence pour l’encadrement ; puis la question 1 compare $u_{n+1} = \ln(1 + u_n)$ à $u_n$.

  **Initialisation.** $u_0 = 1$ vérifie $0 < u_0 \leq 1$.

  **Hérédité.** Si $0 < u_n \leq 1$, alors $1 < 1 + u_n \leq 2$, et par stricte croissance de $\ln$ : $0 < \ln(1 + u_n) \leq \ln 2 < 1$. Donc $0 < u_{n+1} \leq 1$.

  **Conclusion.** Pour tout $n$, $0 < u_n \leq 1$.

  Comme $u_n > 0$, la question 1 donne $u_{n+1} = \ln(1 + u_n) < u_n$ : la suite est (strictement) décroissante.

  > **5. Démarche.** Décroissante et minorée, la suite converge ; sa limite est un point fixe de $x \mapsto \ln(1 + x)$, et la question 1 montre que $0$ est le seul.

  **Étape 1 : convergence.** La suite $(u_n)$ est décroissante et minorée par $0$ : elle converge vers un réel $\ell$. Comme $0 \leq u_n \leq 1$ pour tout $n$, on a $0 \leq \ell \leq 1$ par passage à la limite.

  **Étape 2 : équation vérifiée par $\ell$.** La fonction $x \mapsto \ln(1 + x)$ est continue sur $\interff{0}{1}$, donc $\ell = \ln(1 + \ell)$.

  **Étape 3 : résolution.** Si l’on avait $\ell > 0$, la question 1 donnerait $\ln(1 + \ell) < \ell$ : c’est impossible. Donc $\ell = 0$.

  **Conclusion.** $\lim\limits_{n \to +\infty} u_n = 0$.

  > **6. Démarche.** Pour majorer $\dfrac{1}{\ln(1 + x)}$, il faut **minorer** $\ln(1 + x)$ (question 2), et inversement (question 3). Passer à l’inverse renverse les inégalités entre nombres strictement positifs.

  **À droite.** D’après la question 2, $\ln(1 + x) \geq \dfrac{2x}{2 + x} > 0$. En passant aux inverses :

  $$
  \frac{1}{\ln(1 + x)} \leq \frac{2 + x}{2x} = \frac{1}{x} + \frac{1}{2}.
  $$

  **À gauche.** Posons $D(x) = 1 - \dfrac{x}{2} + \dfrac{x^2}{3}$, de sorte que la question 3 s’écrit $\ln(1 + x) \leq x\,D(x)$. Pour $x \in \interof{0}{1}$ :

  - $x\,D(x) \geq \ln(1 + x) > 0$, donc $D(x) > 0$ ;
  - $D(x) - 1 = \dfrac{x(2x - 3)}{6} \leq 0$, donc $D(x) \leq 1$.

  En passant aux inverses, $\dfrac{1}{\ln(1 + x)} \geq \dfrac{1}{x\,D(x)}$, donc :

  $$
  \begin{aligned}
  \frac{1}{\ln(1 + x)} - \frac{1}{x} &\geq \frac{1 - D(x)}{x\,D(x)} \\
  &= \frac{\frac{1}{2} - \frac{x}{3}}{D(x)} \\
  &\geq \frac{1}{2} - \frac{x}{3},
  \end{aligned}
  $$

  car $\dfrac{1}{2} - \dfrac{x}{3} > 0$ et $0 < D(x) \leq 1$.

  > **7. Démarche.** On applique la question 6 à $x = u_n$, puis on additionne les inégalités : la somme des écarts $\dfrac{1}{u_{k+1}} - \dfrac{1}{u_k}$ se télescope.

  **Étape 1 : majorer chaque différence, puis additionner.** D’après la question 4, $u_n \in \interof{0}{1}$, et $\dfrac{1}{\ln(1 + u_n)} = \dfrac{1}{u_{n+1}}$. La question 6 donne $\dfrac{1}{u_{n+1}} - \dfrac{1}{u_n} \leq \dfrac{1}{2}$. En additionnant pour $k$ de $0$ à $n - 1$ :

  $$
  \frac{1}{u_n} - \frac{1}{u_0} = \sum_{k=0}^{n-1}\left(\frac{1}{u_{k+1}} - \frac{1}{u_k}\right) \leq \frac{n}{2},
  $$

  donc :

  $$
  \frac{1}{u_n} \leq 1 + \frac{n}{2} = \frac{n + 2}{2}.
  $$

  **Conclusion.** Par passage à l’inverse, $u_n \geq \dfrac{2}{n + 2}$ (vrai aussi pour $n = 0$).

  > **8. Démarche.** L’inégalité de gauche de la question 6, avec $u_n \leq 1$, donne d’abord une minoration grossière ; elle fournit une majoration de $u_n$, que l’on réinjecte dans la même inégalité pour l’améliorer.

  **Étape 1 : une première minoration.** D’après la question 6, et comme $u_n \leq 1$ :

  $$
  \begin{aligned}
  \frac{1}{u_{n+1}} - \frac{1}{u_n} &\geq \frac{1}{2} - \frac{u_n}{3} \\
  &\geq \frac{1}{2} - \frac{1}{3} \\
  &= \frac{1}{6}.
  \end{aligned}
  $$

  **Étape 2 : majoration de $u_n$.** On additionne ces inégalités du rang $0$ au rang $n - 1$, comme à la question 7, avec $\dfrac{1}{u_0} = 1$ :

  $$
  \frac{1}{u_n} \geq 1 + \frac{n}{6} = \frac{n + 6}{6}.
  $$

  En passant aux inverses de nombres strictement positifs, $u_n \leq \dfrac{6}{n + 6}$.

  **Étape 3 : on réinjecte.** On utilise cette majoration, au rang $k$, dans l’inégalité de la question 6 :

  $$
  \begin{aligned}
  \frac{1}{u_{k+1}} - \frac{1}{u_k} &\geq \frac{1}{2} - \frac{u_k}{3} \\
  &\geq \frac{1}{2} - \frac{1}{3} \times \frac{6}{k + 6} \\
  &= \frac{1}{2} - \frac{2}{k + 6}.
  \end{aligned}
  $$

  > **9. Démarche.** On reconnaît $\ln j - \ln(j - 1) = \ln\left(1 + \dfrac{1}{j - 1}\right)$, que la question 1 minore. Puis la somme des $\ln j - \ln(j - 1)$ se télescope.

  **Étape 1 : minorer $\ln j - \ln(j - 1)$.** Avec $x = \dfrac{1}{j - 1} > 0$, la question 1 donne :

  $$
  \begin{aligned}
  \ln j - \ln(j - 1) &= \ln\left(\frac{j}{j - 1}\right) \\
  &= \ln\left(1 + \frac{1}{j - 1}\right) \geq \frac{\frac{1}{j - 1}}{1 + \frac{1}{j - 1}} \\
  &= \frac{1}{j}.
  \end{aligned}
  $$

  **Étape 2 : additionner.** En additionnant pour $j$ de $6$ à $n + 5$ :

  $$
  \begin{aligned}
  \frac{1}{6} + \cdots + \frac{1}{n + 5} &\leq \sum_{j=6}^{n+5}\big(\ln j - \ln(j - 1)\big) \\
  &= \ln(n + 5) - \ln 5 \\
  &= \ln\left(\frac{n + 5}{5}\right).
  \end{aligned}
  $$

  > **10. Démarche.** On additionne l’inégalité de la question 8, on majore la somme des $\dfrac{1}{k + 6}$ avec la question 9, puis on conclut avec le théorème des gendarmes et les croissances comparées.

  **Étape 1 : minoration de $n\,u_n$.** D’après la question 7, $n\,u_n \geq \dfrac{2n}{n + 2}$.

  **Étape 2 : somme des inégalités de la question 8.** On les additionne pour $k$ de $0$ à $n - 1$. Les dénominateurs $k + 6$ vont de $6$ à $n + 5$, et on majore leur somme avec la question 9 :

  $$
  \begin{aligned}
  \frac{1}{u_n} - 1 &\geq \frac{n}{2} - 2\left(\frac{1}{6} + \cdots + \frac{1}{n + 5}\right) \\
  &\geq \frac{n}{2} - 2\ln\left(\frac{n + 5}{5}\right).
  \end{aligned}
  $$

  Donc $\dfrac{1}{u_n} \geq \psi(n)$, avec $\psi(x) = 1 + \dfrac{x}{2} - 2\ln(x + 5) + 2\ln 5$.

  **Étape 3 : $\psi(n)$ est strictement positif.** Pour $x \geq 0$ :

  $$
  \begin{aligned}
  \psi'(x) &= \frac{1}{2} - \frac{2}{x + 5} \\
  &= \frac{x + 1}{2(x + 5)} > 0.
  \end{aligned}
  $$

  $\psi$ est croissante et $\psi(0) = 1$, donc $\psi(n) \geq 1 > 0$. On peut passer aux inverses : $u_n \leq \dfrac{1}{\psi(n)}$, d’où

  $$
  \frac{2n}{n + 2} \leq n\,u_n \leq \frac{n}{\psi(n)}.
  $$

  **Étape 4 : limite du minorant.** $\dfrac{2n}{n + 2} = \dfrac{2}{1 + \frac{2}{n}}$ tend vers $2$.

  **Étape 5 : limite du majorant.** On divise le numérateur et le dénominateur par $n$ :

  $$
  \frac{n}{\psi(n)} = \frac{1}{\dfrac{1}{n} + \dfrac{1}{2} - 2\,\dfrac{\ln(n + 5)}{n} + 2\,\dfrac{\ln 5}{n}}.
  $$

  Par croissances comparées, $\dfrac{\ln(n + 5)}{n + 5}$ tend vers $0$, donc

  $$
  \frac{\ln(n + 5)}{n} = \frac{\ln(n + 5)}{n + 5} \times \frac{n + 5}{n}
  $$

  tend vers $0 \times 1 = 0$. Le dénominateur tend vers $\dfrac{1}{2}$, donc le majorant tend vers $2$.

  **Conclusion.** D’après le théorème des gendarmes :

  $$
  \lim_{n \to +\infty} n\,u_n = 2.
  $$

  *Vérification :* $1\,000 \times u_{1\,000} \approx 2{,}0001$, et l’encadrement donne pour $n = 1\,000$ : $1{,}996 \leq n\,u_n \leq 2{,}039$. La majoration converge lentement, à cause du terme en $\ln n$.

  **À retenir.** Pour une suite $u_{n+1} = g(u_n)$ qui tend vers $0$, on étudie souvent une suite auxiliaire comme $\dfrac{1}{u_n}$, dont les accroissements $\dfrac{1}{u_{n+1}} - \dfrac{1}{u_n}$ ont une limite simple. En additionnant ces accroissements (somme télescopique), on obtient un encadrement de $\dfrac{1}{u_n}$, donc de $u_n$. Les inégalités fines sur $\ln(1 + x)$ s’obtiennent toutes en étudiant une différence nulle en $0$.
---
