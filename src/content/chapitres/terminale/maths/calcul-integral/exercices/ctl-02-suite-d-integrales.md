---
titre: Une suite d’intégrales
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - calcul-integral
  - suites
  - logarithme
ordre: 2

enonce: |
  Pour tout entier naturel $n$, on pose

  $$
  I_n = \int_0^1 \frac{x^n}{1 + x}\,\mathrm{d}x.
  $$

  1. Calculer $I_0$.
  2. Montrer que, pour tout entier naturel $n$, $I_n + I_{n+1} = \dfrac{1}{n + 1}$. En déduire $I_1$ et $I_2$.
  3. Montrer que la suite $(I_n)$ est décroissante et positive. Que peut-on en déduire ?
  4. Montrer que, pour tout entier naturel $n$, $I_n \leq \dfrac{1}{n + 1}$. En déduire la limite de la suite $(I_n)$.
  5. À l’aide des questions 2 et 3, montrer que, pour tout entier $n \geq 1$,
     $$
     \frac{1}{2(n + 1)} \leq I_n \leq \frac{1}{2n}.
     $$
     En déduire la limite de $n\,I_n$ quand $n$ tend vers $+\infty$.
  6. Écrire une fonction Python `I(n)` qui renvoie la valeur de $I_n$, en utilisant la relation de la question 2 et la valeur de $I_0$ (on dispose de `log` du module `math`).

indices:
  - |
    Question 2 : par linéarité, $I_n + I_{n+1} = \displaystyle\int_0^1 \frac{x^n(1 + x)}{1 + x}\,\mathrm{d}x$. Question 3 : sur $\interff{0}{1}$, $x^{n+1} = x \times x^n \leq x^n$, et la fonction intégrée est positive.
  - |
    Question 4 : sur $\interff{0}{1}$, $\dfrac{1}{1 + x} \leq 1$. Question 5 : la suite décroît, donc $I_{n+1} \leq I_n$, d’où $\dfrac{1}{n + 1} = I_n + I_{n+1} \leq 2I_n$ ; de même, $2I_n \leq I_{n-1} + I_n = \dfrac{1}{n}$.

correction: |
  > **1. Démarche.** On reconnaît une forme $\dfrac{u'}{u}$ avec $u(x) = 1 + x > 0$.

  Pour $n = 0$, $x^0 = 1$. Donc :

  $$
  \begin{aligned}
  I_0 &= \int_0^1 \frac{1}{1 + x}\,\mathrm{d}x \\
  &= \Big[\ln(1 + x)\Big]_0^1 \\
  &= \ln 2 - \ln 1 = \ln 2.
  \end{aligned}
  $$

  **Conclusion.** $I_0 = \ln 2$.

  > **2. Démarche.** On ne sait pas calculer $I_n$ directement, mais la somme $I_n + I_{n+1}$ se simplifie par linéarité : le facteur $1 + x$ apparaît au numérateur.

  **Étape 1 : calcul de la somme.** On regroupe, on factorise $x^n$, puis on simplifie par $1 + x \neq 0$ :

  $$
  \begin{aligned}
  I_n + I_{n+1} &= \int_0^1 \frac{x^n + x^{n+1}}{1 + x}\,\mathrm{d}x \\
  &= \int_0^1 \frac{x^n(1 + x)}{1 + x}\,\mathrm{d}x \\
  &= \int_0^1 x^n\,\mathrm{d}x \\
  &= \left[\frac{x^{n+1}}{n + 1}\right]_0^1 \\
  &= \frac{1}{n + 1}.
  \end{aligned}
  $$

  **Étape 2 : $I_1$.** Avec $n = 0$, $I_0 + I_1 = 1$, donc $I_1 = 1 - \ln 2$.

  **Étape 3 : $I_2$.** Avec $n = 1$, $I_1 + I_2 = \dfrac{1}{2}$, donc $I_2 = \dfrac{1}{2} - (1 - \ln 2) = \ln 2 - \dfrac{1}{2}$.

  **Conclusion.** $I_n + I_{n+1} = \dfrac{1}{n + 1}$, $I_1 = 1 - \ln 2$ et $I_2 = \ln 2 - \dfrac{1}{2}$.

  > **3. Démarche.** Pour comparer $I_{n+1}$ et $I_n$, on compare les fonctions intégrées sur $\interff{0}{1}$, puis on utilise la croissance de l’intégrale (bornes $0 \leq 1$).

  **Étape 1 : décroissance.** Soit $x \in \interff{0}{1}$. On multiplie $x \leq 1$ par $x^n \geq 0$ : $x^{n+1} \leq x^n$. On divise par $1 + x > 0$ :

  $$
  \frac{x^{n+1}}{1 + x} \leq \frac{x^n}{1 + x}.
  $$

  Par croissance de l’intégrale, $I_{n+1} \leq I_n$.

  **Étape 2 : positivité.** Sur $\interff{0}{1}$, $\dfrac{x^n}{1 + x} \geq 0$ et $0 \leq 1$, donc $I_n \geq 0$.

  **Conclusion.** La suite $(I_n)$ est décroissante et minorée par $0$ : elle converge. On ne connaît pas encore sa limite.

  > **4. Démarche.** On majore $\dfrac{1}{1 + x}$ par $1$, puis on intègre l’inégalité. L’encadrement obtenu permet d’appliquer le théorème des gendarmes.

  **Étape 1 : majoration.** Pour $x \in \interff{0}{1}$, $1 + x \geq 1$, donc $\dfrac{1}{1 + x} \leq 1$ et $\dfrac{x^n}{1 + x} \leq x^n$. On intègre :

  $$
  I_n \leq \int_0^1 x^n\,\mathrm{d}x = \frac{1}{n + 1}.
  $$

  **Étape 2 : limite.** On a donc $0 \leq I_n \leq \dfrac{1}{n + 1}$, et $\dfrac{1}{n + 1}$ tend vers $0$.

  **Conclusion.** D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} I_n = 0$.

  > **5. Démarche.** On combine la relation de la question 2 et la décroissance : dans une somme de deux termes, le plus grand est au moins la moitié de la somme, et le plus petit au plus la moitié.

  **Étape 1 : minoration.** La suite décroît, donc $I_{n+1} \leq I_n$. On ajoute $I_n$ :

  $$
  \begin{aligned}
  \frac{1}{n + 1} &= I_n + I_{n+1} \\
  &\leq 2I_n, \ \text{donc}\ I_n \\
  &\geq \frac{1}{2(n + 1)}.
  \end{aligned}
  $$

  **Étape 2 : majoration.** Pour $n \geq 1$, la question 2 au rang $n - 1$ donne $I_{n-1} + I_n = \dfrac{1}{n}$. Comme $I_n \leq I_{n-1}$ :

  $$
  2I_n \leq I_{n-1} + I_n = \frac{1}{n}, \ \text{donc}\ I_n \leq \frac{1}{2n}.
  $$

  **Étape 3 : multiplication par $n > 0$.**

  $$
  \frac{n}{2(n + 1)} \leq n\,I_n \leq \frac{1}{2}.
  $$

  **Étape 4 : limite.** On divise le numérateur et le dénominateur par $n$ :

  $$
  \frac{n}{2(n + 1)} = \frac{1}{2\left(1 + \frac{1}{n}\right)},
  $$

  qui tend vers $\dfrac{1}{2}$.

  **Conclusion.** D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} n\,I_n = \dfrac{1}{2}$ : pour $n$ grand, $I_n \approx \dfrac{1}{2n}$.

  > **6. Démarche.** On part de $I_0 = \ln 2$ et on applique $n$ fois la relation $I_{k+1} = \dfrac{1}{k + 1} - I_k$.

  ```python
  from math import log

  def I(n):
      valeur = log(2)                  # I_0
      for k in range(n):
          valeur = 1 / (k + 1) - valeur    # I_(k+1) à partir de I_k
      return valeur
  ```

  Par exemple `I(2)` renvoie environ `0.1931`, soit $\ln 2 - \dfrac{1}{2}$.

  **À retenir.** Pour une suite d’intégrales : on compare les fonctions intégrées pour le sens de variation, on les encadre pour obtenir des bornes (et la limite par les gendarmes), et on cherche une relation entre deux termes consécutifs (ici par linéarité, souvent par intégration par parties).
---
