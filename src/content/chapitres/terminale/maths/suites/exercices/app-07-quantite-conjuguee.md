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
  **1.** On a une forme « $\infty - \infty$ ». On multiplie et on divise par $\sqrt{n + 4} + \sqrt{n}$, qui est strictement positif :

  $$
  u_n = \frac{\left(\sqrt{n + 4} - \sqrt{n}\right)\left(\sqrt{n + 4} + \sqrt{n}\right)}{\sqrt{n + 4} + \sqrt{n}} = \frac{(n + 4) - n}{\sqrt{n + 4} + \sqrt{n}} = \frac{4}{\sqrt{n + 4} + \sqrt{n}}.
  $$

  Le dénominateur tend vers $+\infty$ (somme de deux suites qui tendent vers $+\infty$). Par quotient, $\lim\limits_{n \to +\infty} u_n = 0$.

  **2.** On a encore une forme « $\infty - \infty$ ». On multiplie et on divise par $\sqrt{n^2 + n} + n > 0$ :

  $$
  v_n = \frac{(n^2 + n) - n^2}{\sqrt{n^2 + n} + n} = \frac{n}{\sqrt{n^2 + n} + n}.
  $$

  C’est maintenant une forme « $\dfrac{\infty}{\infty}$ ». Pour $n \geq 1$, $\sqrt{n^2 + n} = \sqrt{n^2\left(1 + \frac{1}{n}\right)} = n\sqrt{1 + \frac{1}{n}}$, car $n > 0$. Donc :

  $$
  v_n = \frac{n}{n\left(\sqrt{1 + \frac{1}{n}} + 1\right)} = \frac{1}{\sqrt{1 + \frac{1}{n}} + 1}.
  $$

  Il reste à montrer que $\sqrt{1 + \frac{1}{n}}$ tend vers $1$. Pour tout réel $x \geq 0$, on a $1 \leq \sqrt{1 + x} \leq 1 + x$, car $(1 + x)^2 = 1 + 2x + x^2 \geq 1 + x$. Avec $x = \dfrac{1}{n}$ :

  $$
  1 \leq \sqrt{1 + \frac{1}{n}} \leq 1 + \frac{1}{n}.
  $$

  Les deux suites qui encadrent tendent vers $1$ : d’après le théorème des gendarmes, $\sqrt{1 + \frac{1}{n}}$ tend vers $1$. Par quotient, $\lim\limits_{n \to +\infty} v_n = \dfrac{1}{1 + 1} = \dfrac{1}{2}$.
---
