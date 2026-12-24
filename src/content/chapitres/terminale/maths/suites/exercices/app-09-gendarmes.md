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
  > **1. Démarche.** $\sin n$ n’a pas de limite, mais il reste entre $-1$ et $1$. On encadre $u_n$ par deux suites qui ont la même limite, puis on applique le théorème des gendarmes.

  **Étape 1 : encadrement.** Pour tout $n \geq 1$, $-1 \leq \sin n \leq 1$. On divise par $n > 0$, ce qui conserve l’ordre :

  $$
  -\frac{1}{n} \leq u_n \leq \frac{1}{n}.
  $$

  **Étape 2 : limites.** $\lim\limits_{n \to +\infty} \left(-\dfrac{1}{n}\right) = 0$ et $\lim\limits_{n \to +\infty} \dfrac{1}{n} = 0$.

  **Conclusion.** D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} u_n = 0$.

  > **2. Démarche.** On encadre d’abord $\dfrac{\cos n}{n}$, puis on ajoute $1$.

  **Étape 1 : encadrement.** Pour tout $n \geq 1$, $-1 \leq \cos n \leq 1$. On divise par $n > 0$, puis on ajoute $1$ :

  $$
  1 - \frac{1}{n} \leq v_n \leq 1 + \frac{1}{n}.
  $$

  **Étape 2 : limites.** Les deux suites qui encadrent tendent vers $1$.

  **Conclusion.** D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} v_n = 1$.

  > **3. Démarche.** On encadre le numérateur grâce à $-1 \leq (-1)^n \leq 1$, puis on divise par $n + 1 > 0$. Il faudra ensuite calculer la limite de deux quotients.

  **Étape 1 : encadrement.** Pour tout $n \geq 1$ :

  $$
  2n - 1 \leq 2n + (-1)^n \leq 2n + 1,
  $$

  $$
  \frac{2n - 1}{n + 1} \leq w_n \leq \frac{2n + 1}{n + 1}.
  $$

  **Étape 2 : limites des deux quotients.** Ce sont des formes « $\dfrac{\infty}{\infty}$ » : on factorise par $n$ en haut et en bas.

  $$
  \begin{aligned}
  \frac{2n - 1}{n + 1} &= \frac{2 - \frac{1}{n}}{1 + \frac{1}{n}} \\
  \frac{2n + 1}{n + 1} &= \frac{2 + \frac{1}{n}}{1 + \frac{1}{n}}
  \end{aligned}
  $$

  Ces deux suites tendent vers $\dfrac{2}{1} = 2$.

  **Conclusion.** D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} w_n = 2$.

  **À retenir.** Le théorème des gendarmes demande **trois** vérifications : un encadrement, deux limites, et le fait que ces limites soient égales. C’est l’outil adapté dès que $\sin n$, $\cos n$ ou $(-1)^n$ apparaît.
---
