---
titre: Obtenir une limite finie par encadrement
type: application
notion: Comparaison et encadrement
difficulte: Moyen
ordre: 9

enonce: |
  Déterminer la limite de chacune des suites suivantes, définies pour tout entier $n \geq 1$.

  1. $u_n = \dfrac{\sin n}{n}$
  2. $v_n = 1 + \dfrac{\cos n}{n}$
  3. $w_n = \dfrac{2n + (-1)^n}{n + 1}$

indices:
  - |
    Encadre d’abord le terme qui n’a pas de limite ($\sin n$, $\cos n$ ou $(-1)^n$) entre $-1$ et $1$, puis divise par le dénominateur, qui est strictement positif.
  - |
    Pour $w_n$, on obtient $\dfrac{2n - 1}{n + 1} \leq w_n \leq \dfrac{2n + 1}{n + 1}$. Calcule la limite des deux suites qui encadrent en factorisant par $n$.

correction: |
  **1.** Pour tout $n \geq 1$, $-1 \leq \sin n \leq 1$. En divisant par $n > 0$ :

  $$
  -\frac{1}{n} \leq u_n \leq \frac{1}{n}.
  $$

  Les suites $\left(-\dfrac{1}{n}\right)$ et $\left(\dfrac{1}{n}\right)$ tendent toutes les deux vers $0$. D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} u_n = 0$.

  **2.** De même, $-\dfrac{1}{n} \leq \dfrac{\cos n}{n} \leq \dfrac{1}{n}$, donc :

  $$
  1 - \frac{1}{n} \leq v_n \leq 1 + \frac{1}{n}.
  $$

  Les deux suites qui encadrent tendent vers $1$. D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} v_n = 1$.

  **3.** Pour tout $n \geq 1$, $-1 \leq (-1)^n \leq 1$, donc $2n - 1 \leq 2n + (-1)^n \leq 2n + 1$. En divisant par $n + 1 > 0$ :

  $$
  \frac{2n - 1}{n + 1} \leq w_n \leq \frac{2n + 1}{n + 1}.
  $$

  En factorisant par $n$ en haut et en bas :

  $$
  \frac{2n - 1}{n + 1} = \frac{2 - \frac{1}{n}}{1 + \frac{1}{n}}
  \qquad\text{et}\qquad
  \frac{2n + 1}{n + 1} = \frac{2 + \frac{1}{n}}{1 + \frac{1}{n}}.
  $$

  Ces deux suites tendent vers $\dfrac{2}{1} = 2$. D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} w_n = 2$.
---
