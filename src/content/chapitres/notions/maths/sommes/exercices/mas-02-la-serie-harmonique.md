---
titre: La série harmonique
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - sommes
  - Logarithme népérien (Terminale)
  - Limites de suites (Terminale)
ordre: 2

enonce: |
  Pour tout entier $n \geq 1$, on pose $H_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k} = 1 + \frac{1}{2} + \cdots + \frac{1}{n}$.

  **Partie A. Une suite qui grandit sans limite**

  1. Montrer que $(H_n)$ est strictement croissante.
  2. Montrer que pour tout $n \geq 1$, $H_{2n} - H_n \geq \dfrac{1}{2}$.
  3. En déduire que pour tout entier $m \geq 0$, $H_{2^m} \geq 1 + \dfrac{m}{2}$.
  4. En déduire que $(H_n)$ tend vers $+\infty$. Justifier que $H_{2^{20}} \geq 11$.

  **Partie B. Comparaison avec le logarithme**

  On admet que pour tout réel $x > -1$, $\ln(1 + x) \leq x$.

  5. Montrer que pour tout entier $k \geq 1$ :
     $$
     \frac{1}{k + 1} \leq \ln(k + 1) - \ln(k) \leq \frac{1}{k}.
     $$
  6. En sommant ces inégalités, montrer que pour tout $n \geq 1$, $\ln(n + 1) \leq H_n \leq 1 + \ln(n)$.
  7. En déduire un encadrement de $H_{1\,000}$ d’amplitude inférieure à $1$.

  **Partie C. La constante d’Euler**

  On pose, pour tout $n \geq 1$, $u_n = H_n - \ln(n)$.

  8. Montrer que $(u_n)$ est décroissante et que $u_n > 0$ pour tout $n \geq 1$. En déduire que $(u_n)$ converge. (Sa limite, notée $\gamma \approx 0,577$, s’appelle la constante d’Euler.)
  9. Montrer que $\dfrac{H_n}{\ln(n)}$ tend vers $1$ quand $n$ tend vers $+\infty$.

indices:
  - |
    Question 2 : $H_{2n} - H_n = \displaystyle\sum_{k=n+1}^{2n} \frac{1}{k}$ compte $n$ termes, et chacun est supérieur ou égal au plus petit, $\dfrac{1}{2n}$. Question 3 : écris $H_{2^m} - H_1$ comme une somme télescopique de différences $H_{2^{i+1}} - H_{2^i}$.
  - |
    Question 5 : $\ln(k + 1) - \ln(k) = \ln\left(1 + \dfrac{1}{k}\right)$ et $\ln(k) - \ln(k + 1) = \ln\left(1 - \dfrac{1}{k + 1}\right)$. Question 6 : la somme des $\ln(k + 1) - \ln(k)$ est télescopique ; pour la majoration, somme de $k = 1$ à $n - 1$ l’inégalité de gauche.

correction: |
  > **1. Démarche.** On étudie le signe de $H_{n+1} - H_n$.

  $H_{n+1} - H_n = \dfrac{1}{n + 1} > 0$ : la suite est strictement croissante.

  > **2. Démarche.** On minore chacun des $n$ termes par le plus petit d’entre eux.

  $H_{2n} - H_n = \displaystyle\sum_{k=n+1}^{2n} \frac{1}{k}$. Pour $n + 1 \leq k \leq 2n$, $\dfrac{1}{k} \geq \dfrac{1}{2n}$, et il y a $2n - (n + 1) + 1 = n$ termes : $H_{2n} - H_n \geq n \times \dfrac{1}{2n} = \dfrac{1}{2}$.

  > **3. Démarche.** On découpe $H_{2^m} - H_1$ en $m$ « paquets » télescopiques, chacun minoré grâce à la question 2.

  Pour $m = 0$ : $H_1 = 1$. Pour $m \geq 1$ :

  $$
  \begin{aligned}
  H_{2^m} - H_1 &= \sum_{i=0}^{m-1} \left(H_{2^{i+1}} - H_{2^i}\right) \geq \sum_{i=0}^{m-1} \frac{1}{2} \\
  &= \frac{m}{2},
  \end{aligned}
  $$

  car chaque différence est de la forme $H_{2n} - H_n$ avec $n = 2^i$. Donc $H_{2^m} \geq 1 + \dfrac{m}{2}$.

  > **4. Démarche.** On montre que la suite dépasse tout réel $A$, puis on utilise la croissance pour garder ce dépassement.

  Soit $A$ un réel. On choisit un entier $m$ tel que $1 + \dfrac{m}{2} > A$. Pour tout $n \geq 2^m$, la croissance donne $H_n \geq H_{2^m} \geq 1 + \dfrac{m}{2} > A$. Donc $H_n$ tend vers $+\infty$. Avec $m = 20$ : $H_{2^{20}} \geq 1 + 10 = 11$.

  > **5. Démarche.** On applique l’inégalité admise avec $x = \dfrac{1}{k}$, puis avec $x = -\dfrac{1}{k + 1}$, qui est bien strictement supérieur à $-1$.

  **Étape 1 : inégalité de droite.** On prend $x = \dfrac{1}{k}$ dans $\ln(1 + x) \leq x$ :

  $$
  \begin{aligned}
  \ln(k + 1) - \ln(k) &= \ln\left(\frac{k + 1}{k}\right) \\
  &= \ln\left(1 + \frac{1}{k}\right) \\
  &\leq \frac{1}{k}.
  \end{aligned}
  $$

  **Étape 2 : inégalité de gauche.** On prend $x = -\dfrac{1}{k + 1}$, qui est bien strictement supérieur à $-1$ :

  $$
  \begin{aligned}
  \ln(k) - \ln(k + 1) &= \ln\left(\frac{k}{k + 1}\right) \\
  &= \ln\left(1 - \frac{1}{k + 1}\right) \\
  &\leq -\frac{1}{k + 1}.
  \end{aligned}
  $$

  En multipliant par $-1$, le sens de l’inégalité change : $\ln(k + 1) - \ln(k) \geq \dfrac{1}{k + 1}$.

  **Conclusion.** Pour tout entier $k \geq 1$ :

  $$
  \frac{1}{k + 1} \leq \ln(k + 1) - \ln(k) \leq \frac{1}{k}.
  $$

  > **6. Démarche.** On somme chaque inégalité ; la somme des $\ln(k + 1) - \ln(k)$ est télescopique.

  En sommant l’inégalité de droite pour $k$ de $1$ à $n$ : $\ln(n + 1) - \ln(1) \leq H_n$, soit $\ln(n + 1) \leq H_n$.

  Pour $n \geq 2$, en sommant l’inégalité de gauche pour $k$ de $1$ à $n - 1$ : $\displaystyle\sum_{k=1}^{n-1} \frac{1}{k + 1} = H_n - 1 \leq \ln(n) - \ln(1)$, soit $H_n \leq 1 + \ln(n)$. Pour $n = 1$, c’est l’égalité $1 = 1 + \ln 1$.

  > **7. Démarche.** On applique l’encadrement avec $n = 1\,000$.

  $\ln(1\,001) \leq H_{1\,000} \leq 1 + \ln(1\,000)$, soit environ $6{,}909 \leq H_{1\,000} \leq 7{,}908$ : amplitude $1 + \ln(1\,000) - \ln(1\,001) < 1$. (La calculatrice donne $H_{1\,000} \approx 7{,}485$.)

  > **8. Démarche.** On étudie le signe de $u_{n+1} - u_n$ avec la question 5, puis on minore $u_n$ avec la question 6.

  $u_{n+1} - u_n = \dfrac{1}{n + 1} - \big(\ln(n + 1) - \ln(n)\big) \leq 0$ d’après la question 5 : $(u_n)$ est décroissante.

  D’après la question 6, $u_n = H_n - \ln(n) \geq \ln(n + 1) - \ln(n) > 0$. La suite $(u_n)$ est décroissante et minorée par $0$ : elle converge.

  > **9. Démarche.** On écrit $H_n = \ln(n) + u_n$ et on divise par $\ln(n)$, pour $n \geq 2$.

  $\dfrac{H_n}{\ln(n)} = 1 + \dfrac{u_n}{\ln(n)}$. Comme $0 < u_n \leq u_1 = 1$ et $\ln(n) \to +\infty$, le quotient $\dfrac{u_n}{\ln(n)}$ tend vers $0$ (théorème des gendarmes). Donc $\dfrac{H_n}{\ln(n)}$ tend vers $1$.

  **À retenir.** Une somme de termes qui tendent vers $0$ peut quand même tendre vers $+\infty$. Pour l’estimer, on compare chaque terme à une différence $f(k + 1) - f(k)$, puis on télescope : ici $H_n$ se comporte comme $\ln(n)$.
---
