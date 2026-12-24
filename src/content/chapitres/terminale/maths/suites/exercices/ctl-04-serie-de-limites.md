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
  > **1. Démarche.** Le numérateur tend vers $+\infty$ et le dénominateur vers $-\infty$ : forme indéterminée « $\dfrac{\infty}{\infty}$ ». On factorise en haut et en bas par $n^2$.

  **Étape 1 : définition.** $2 - n^2 = 0$ équivaut à $n^2 = 2$, qui n’a pas de solution entière : $a_n$ est bien défini.

  **Étape 2 : factorisation.** Pour $n \geq 1$ :

  $$
  \begin{aligned}
  a_n &= \frac{n^2\left(3 - \frac{2}{n} + \frac{1}{n^2}\right)}{n^2\left(\frac{2}{n^2} - 1\right)} \\
  &= \frac{3 - \frac{2}{n} + \frac{1}{n^2}}{\frac{2}{n^2} - 1}.
  \end{aligned}
  $$

  **Étape 3 : limites.** Le numérateur tend vers $3$ et le dénominateur vers $-1$.

  **Conclusion.** Par quotient, $\lim\limits_{n \to +\infty} a_n = \dfrac{3}{-1} = -3$.

  > **2. Démarche.** Forme « $\infty - \infty$ » avec une racine carrée : on utilise la quantité conjuguée, puis on factorise par $n$.

  **Étape 1 : quantité conjuguée.** $\sqrt{n^2 + 2n} + n > 0$, donc

  $$
  \begin{aligned}
  b_n &= \frac{\left(\sqrt{n^2 + 2n} - n\right)\left(\sqrt{n^2 + 2n} + n\right)}{\sqrt{n^2 + 2n} + n} \\
  &= \frac{(n^2 + 2n) - n^2}{\sqrt{n^2 + 2n} + n} \\
  &= \frac{2n}{\sqrt{n^2 + 2n} + n}.
  \end{aligned}
  $$

  **Étape 2 : simplification par $n$.** Comme $n > 0$, $\sqrt{n^2 + 2n} = n\sqrt{1 + \dfrac{2}{n}}$, donc

  $$
  \begin{aligned}
  b_n &= \frac{2n}{n\left(\sqrt{1 + \frac{2}{n}} + 1\right)} \\
  &= \frac{2}{\sqrt{1 + \frac{2}{n}} + 1}.
  \end{aligned}
  $$

  **Étape 3 : limite de la racine.** Pour tout réel $x \geq 0$, $1 \leq 1 + x \leq (1 + x)^2$, donc $1 \leq \sqrt{1 + x} \leq 1 + x$. Avec $x = \dfrac{2}{n}$ :

  $$
  1 \leq \sqrt{1 + \frac{2}{n}} \leq 1 + \frac{2}{n}.
  $$

  D’après le théorème des gendarmes, la racine tend vers $1$.

  **Conclusion.** Par quotient, $\lim\limits_{n \to +\infty} b_n = \dfrac{2}{1 + 1} = 1$.

  > **3. Démarche.** $\sin n$ n’a pas de limite, mais il est compris entre $-1$ et $1$ : on encadre $c_n$ et on utilise le théorème des gendarmes.

  **Étape 1 : encadrement.** Pour tout $n \geq 1$, $-1 \leq \sin n \leq 1$. On multiplie par $\dfrac{n}{n^2 + 1} > 0$ :

  $$
  -\frac{n}{n^2 + 1} \leq c_n \leq \frac{n}{n^2 + 1}.
  $$

  **Étape 2 : limite des suites qui encadrent.**

  $$
  \begin{aligned}
  \frac{n}{n^2 + 1} &= \frac{n}{n^2\left(1 + \frac{1}{n^2}\right)} \\
  &= \frac{1}{n} \times \frac{1}{1 + \frac{1}{n^2}}.
  \end{aligned}
  $$

  Le premier facteur tend vers $0$ et le second vers $1$ : le produit tend vers $0$. Son opposé aussi.

  **Conclusion.** D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} c_n = 0$.

  > **4. Démarche.** Forme indéterminée avec des puissances : le terme dominant est $3^n$, car $3 > 2$. On divise le numérateur et le dénominateur par $3^n$.

  **Étape 1 : transformation.** Comme $3^n > 0$ :

  $$
  d_n = \frac{\frac{2^n}{3^n} - 1}{\frac{2^n}{3^n} + 1} = \frac{\left(\frac{2}{3}\right)^n - 1}{\left(\frac{2}{3}\right)^n + 1}.
  $$

  **Étape 2 : limite.** $-1 < \dfrac{2}{3} < 1$, donc $\left(\dfrac{2}{3}\right)^n$ tend vers $0$.

  **Conclusion.** Par quotient, $\lim\limits_{n \to +\infty} d_n = \dfrac{0 - 1}{0 + 1} = -1$.

  > **5. Démarche.** Forme « $\infty - \infty$ » : on factorise par le terme dominant, qui est $n$.

  **Étape 1 : factorisation.** Pour $n \geq 1$, $n = \sqrt{n} \times \sqrt{n}$, donc $\dfrac{\sqrt{n}}{n} = \dfrac{1}{\sqrt{n}}$ :

  $$
  e_n = n\left(1 - \frac{\sqrt{n}}{n}\right) = n\left(1 - \frac{1}{\sqrt{n}}\right).
  $$

  **Étape 2 : limites.** $n$ tend vers $+\infty$, et la parenthèse tend vers $1$ car $\dfrac{1}{\sqrt{n}}$ tend vers $0$.

  **Conclusion.** Par produit, $\lim\limits_{n \to +\infty} e_n = +\infty$.

  **À retenir.** À chaque forme son outil : factorisation par le terme dominant (polynômes, puissances), quantité conjuguée (racines), encadrement ($\sin$, $\cos$, $(-1)^n$). On nomme toujours l’indétermination avant de choisir.
---
