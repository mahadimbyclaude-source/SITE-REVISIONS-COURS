---
titre: Une série de limites à justifier
type: controle
difficulte: Moyen
duree_estimee: 25
chapitres_mobilises:
  - suites
ordre: 4

enonce: |
  Déterminer la limite de chacune des suites suivantes, définies pour tout entier $n \geq 1$. Chaque réponse doit être justifiée.

  1. $a_n = \dfrac{3n^2 - 2n + 1}{2 - n^2}$
  2. $b_n = \sqrt{n^2 + 2n} - n$
  3. $c_n = \dfrac{n \sin n}{n^2 + 1}$
  4. $d_n = \dfrac{2^n - 3^n}{2^n + 3^n}$
  5. $e_n = n - \sqrt{n}$

indices:
  - |
    Repère d’abord la nature de chaque suite : forme indéterminée à lever (factorisation, quantité conjuguée) ou terme borné ($\sin n$) à encadrer.
  - |
    Pour $b_n$, multiplie et divise par $\sqrt{n^2 + 2n} + n$. Pour $d_n$, divise le numérateur et le dénominateur par $3^n$. Pour $e_n$, factorise par $n$.

correction: |
  **1.** Le dénominateur ne s’annule pas, car $n^2 = 2$ n’a pas de solution entière. On a une forme « $\dfrac{\infty}{\infty}$ » : on factorise en haut et en bas par $n^2$.

  $$
  a_n = \frac{n^2\left(3 - \frac{2}{n} + \frac{1}{n^2}\right)}{n^2\left(\frac{2}{n^2} - 1\right)} = \frac{3 - \frac{2}{n} + \frac{1}{n^2}}{\frac{2}{n^2} - 1}.
  $$

  Le numérateur tend vers $3$ et le dénominateur vers $-1$. Par quotient, $\lim\limits_{n \to +\infty} a_n = -3$.

  **2.** On a une forme « $\infty - \infty$ ». Avec la quantité conjuguée $\sqrt{n^2 + 2n} + n > 0$ :

  $$
  b_n = \frac{(n^2 + 2n) - n^2}{\sqrt{n^2 + 2n} + n} = \frac{2n}{\sqrt{n^2 + 2n} + n}.
  $$

  Pour $n \geq 1$, $\sqrt{n^2 + 2n} = n\sqrt{1 + \frac{2}{n}}$, donc $b_n = \dfrac{2}{\sqrt{1 + \frac{2}{n}} + 1}$.

  Pour tout réel $x \geq 0$, $1 \leq \sqrt{1 + x} \leq 1 + x$, car $(1 + x)^2 = 1 + 2x + x^2 \geq 1 + x$. Avec $x = \dfrac{2}{n}$, on obtient $1 \leq \sqrt{1 + \frac{2}{n}} \leq 1 + \dfrac{2}{n}$, et le théorème des gendarmes montre que $\sqrt{1 + \frac{2}{n}}$ tend vers $1$. Par quotient, $\lim\limits_{n \to +\infty} b_n = \dfrac{2}{1 + 1} = 1$.

  **3.** Pour tout $n \geq 1$, $-1 \leq \sin n \leq 1$. En multipliant par $\dfrac{n}{n^2 + 1} > 0$ :

  $$
  -\frac{n}{n^2 + 1} \leq c_n \leq \frac{n}{n^2 + 1}.
  $$

  Or $\dfrac{n}{n^2 + 1} = \dfrac{1}{n} \times \dfrac{1}{1 + \frac{1}{n^2}}$, qui tend vers $0 \times 1 = 0$. Les deux suites qui encadrent tendent vers $0$ : d’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} c_n = 0$.

  **4.** On a une forme « $\dfrac{\infty}{\infty}$ ». En divisant le numérateur et le dénominateur par $3^n > 0$ :

  $$
  d_n = \frac{\left(\frac{2}{3}\right)^n - 1}{\left(\frac{2}{3}\right)^n + 1}.
  $$

  Comme $-1 < \dfrac{2}{3} < 1$, $\left(\dfrac{2}{3}\right)^n$ tend vers $0$. Par quotient, $\lim\limits_{n \to +\infty} d_n = \dfrac{0 - 1}{0 + 1} = -1$.

  **5.** On a une forme « $\infty - \infty$ ». Pour $n \geq 1$, on factorise par $n$ :

  $$
  e_n = n\left(1 - \frac{\sqrt{n}}{n}\right) = n\left(1 - \frac{1}{\sqrt{n}}\right).
  $$

  La parenthèse tend vers $1$ et $n$ tend vers $+\infty$. Par produit, $\lim\limits_{n \to +\infty} e_n = +\infty$.
---
