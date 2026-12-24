---
titre: Utiliser la quantité conjuguée
type: application
notion: Limites et opérations
difficulte: Moyen
ordre: 7

enonce: |
  Déterminer la limite de chacune des suites suivantes, définies pour tout entier $n \geq 1$.

  1. $u_n = \sqrt{n + 4} - \sqrt{n}$
  2. $v_n = \sqrt{n^2 + n} - n$

indices:
  - |
    Les deux suites donnent la forme « $\infty - \infty$ ». Multiplie et divise par la quantité conjuguée, puis utilise $(a - b)(a + b) = a^2 - b^2$.
  - |
    Pour $v_n$, tu obtiens $\dfrac{n}{\sqrt{n^2 + n} + n}$. Factorise par $n^2$ sous la racine : pour $n \geq 1$, $\sqrt{n^2 + n} = n\sqrt{1 + \frac{1}{n}}$.

correction: |
  > **1. Démarche.** C’est une forme « $\infty - \infty$ » avec des racines carrées. On multiplie et on divise par la quantité conjuguée $\sqrt{n + 4} + \sqrt{n}$ : grâce à $(a - b)(a + b) = a^2 - b^2$, les racines disparaissent du numérateur.

  **Étape 1 : quantité conjuguée.** Pour $n \geq 1$, $\sqrt{n + 4} + \sqrt{n} > 0$, donc on peut diviser par ce nombre :

  $$
  \begin{aligned}
  u_n &= \frac{\left(\sqrt{n + 4} - \sqrt{n}\right)\left(\sqrt{n + 4} + \sqrt{n}\right)}{\sqrt{n + 4} + \sqrt{n}} \\
  &= \frac{(n + 4) - n}{\sqrt{n + 4} + \sqrt{n}} \\
  &= \frac{4}{\sqrt{n + 4} + \sqrt{n}}.
  \end{aligned}
  $$

  **Étape 2 : limite.** $\sqrt{n + 4}$ et $\sqrt{n}$ tendent vers $+\infty$, donc le dénominateur tend vers $+\infty$. Le numérateur est constant.

  **Conclusion.** Par quotient, $\lim\limits_{n \to +\infty} u_n = 0$.

  > **2. Démarche.** Même idée, mais il restera une forme « $\dfrac{\infty}{\infty}$ » : il faudra ensuite factoriser par $n$.

  **Étape 1 : quantité conjuguée.** Pour $n \geq 1$ :

  $$
  \begin{aligned}
  v_n &= \frac{\left(\sqrt{n^2 + n} - n\right)\left(\sqrt{n^2 + n} + n\right)}{\sqrt{n^2 + n} + n} \\
  &= \frac{(n^2 + n) - n^2}{\sqrt{n^2 + n} + n} \\
  &= \frac{n}{\sqrt{n^2 + n} + n}.
  \end{aligned}
  $$

  **Étape 2 : on sort $n$ de la racine.** Comme $n > 0$, $\sqrt{n^2} = n$, donc

  $$
  \begin{aligned}
  \sqrt{n^2 + n} &= \sqrt{n^2\left(1 + \frac{1}{n}\right)} \\
  &= n\sqrt{1 + \frac{1}{n}}.
  \end{aligned}
  $$

  **Étape 3 : on simplifie par $n$.**

  $$
  \begin{aligned}
  v_n &= \frac{n}{n\left(\sqrt{1 + \frac{1}{n}} + 1\right)} \\
  &= \frac{1}{\sqrt{1 + \frac{1}{n}} + 1}.
  \end{aligned}
  $$

  **Étape 4 : limite de la racine.** Pour tout réel $x \geq 0$, $1 \leq 1 + x \leq (1 + x)^2$, donc $1 \leq \sqrt{1 + x} \leq 1 + x$. Avec $x = \dfrac{1}{n}$ :

  $$
  1 \leq \sqrt{1 + \frac{1}{n}} \leq 1 + \frac{1}{n}.
  $$

  Les deux suites qui encadrent tendent vers $1$. D’après le théorème des gendarmes, $\sqrt{1 + \dfrac{1}{n}}$ tend vers $1$.

  **Conclusion.** Par quotient, $\lim\limits_{n \to +\infty} v_n = \dfrac{1}{1 + 1} = \dfrac{1}{2}$.

  **À retenir.** La quantité conjuguée est le réflexe devant une différence de racines carrées. Attention à $\sqrt{n^2 + n}$ : ce n’est pas $n + \sqrt{n}$.
---
