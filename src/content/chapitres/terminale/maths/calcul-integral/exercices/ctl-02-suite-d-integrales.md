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

  $I_0 = \displaystyle\int_0^1 \frac{1}{1 + x}\,\mathrm{d}x = \Big[\ln(1 + x)\Big]_0^1 = \ln 2$.

  > **2. Démarche.** On ne sait pas calculer $I_n$ directement, mais la somme $I_n + I_{n+1}$ se simplifie par linéarité : le facteur $1 + x$ apparaît au numérateur.

  $$
  I_n + I_{n+1} = \int_0^1 \frac{x^n + x^{n+1}}{1 + x}\,\mathrm{d}x = \int_0^1 \frac{x^n(1 + x)}{1 + x}\,\mathrm{d}x = \int_0^1 x^n\,\mathrm{d}x = \left[\frac{x^{n+1}}{n + 1}\right]_0^1 = \frac{1}{n + 1}.
  $$

  Avec $n = 0$ : $I_1 = 1 - I_0 = 1 - \ln 2$. Avec $n = 1$ : $I_2 = \dfrac{1}{2} - I_1 = \ln 2 - \dfrac{1}{2}$.

  > **3. Démarche.** Pour comparer $I_{n+1}$ et $I_n$, on compare les fonctions intégrées sur $\interff{0}{1}$, puis on utilise la croissance de l’intégrale (bornes $0 \leq 1$).

  Pour $x \in \interff{0}{1}$, $x^{n+1} = x \times x^n \leq x^n$ (car $0 \leq x \leq 1$ et $x^n \geq 0$), donc $\dfrac{x^{n+1}}{1 + x} \leq \dfrac{x^n}{1 + x}$. Par croissance de l’intégrale, $I_{n+1} \leq I_n$ : la suite est décroissante.

  De plus, la fonction intégrée est positive sur $\interff{0}{1}$, donc $I_n \geq 0$ par positivité.

  La suite $(I_n)$ est décroissante et minorée par $0$ : elle converge (théorème de convergence monotone).

  > **4. Démarche.** On majore $\dfrac{1}{1 + x}$ par $1$, puis on intègre l’inégalité. L’encadrement obtenu permet d’appliquer le théorème des gendarmes.

  Pour $x \in \interff{0}{1}$, $1 + x \geq 1$, donc $\dfrac{x^n}{1 + x} \leq x^n$. En intégrant :

  $$
  0 \leq I_n \leq \int_0^1 x^n\,\mathrm{d}x = \frac{1}{n + 1}.
  $$

  Comme $\dfrac{1}{n + 1} \to 0$, le théorème des gendarmes donne $\lim\limits_{n \to +\infty} I_n = 0$.

  > **5. Démarche.** On combine la relation de la question 2 et la décroissance : dans une somme de deux termes, le plus grand est au moins la moitié de la somme, et le plus petit au plus la moitié.

  La suite décroît, donc $I_{n+1} \leq I_n$, et $\dfrac{1}{n + 1} = I_n + I_{n+1} \leq 2I_n$ : $I_n \geq \dfrac{1}{2(n + 1)}$.

  Pour $n \geq 1$, on applique la question 2 au rang $n - 1$ : $I_{n-1} + I_n = \dfrac{1}{n}$. Comme $I_n \leq I_{n-1}$, $2I_n \leq I_{n-1} + I_n = \dfrac{1}{n}$ : $I_n \leq \dfrac{1}{2n}$.

  En multipliant par $n > 0$ :

  $$
  \frac{n}{2(n + 1)} \leq n\,I_n \leq \frac{1}{2}.
  $$

  Or $\dfrac{n}{2(n + 1)} = \dfrac{1}{2\left(1 + \frac{1}{n}\right)} \to \dfrac{1}{2}$. Par le théorème des gendarmes, $\lim\limits_{n \to +\infty} n\,I_n = \dfrac{1}{2}$ : pour $n$ grand, $I_n \approx \dfrac{1}{2n}$.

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
