---
titre: Une fonction définie par une intégrale
type: application
notion: Intégrale et primitive
difficulte: Moyen
ordre: 11

enonce: |
  Soit $F$ la fonction définie sur $\R$ par

  $$
  F(x) = \int_0^x \frac{1}{1 + t^4}\,\mathrm{d}t.
  $$

  On ne cherche pas à calculer $F(x)$.

  1. Justifier que $F$ est dérivable sur $\R$ et calculer $F'(x)$. En déduire le sens de variation de $F$.
  2. Calculer $F(0)$, puis donner le signe de $F(x)$ selon les valeurs de $x$.
  3. Déterminer une équation de la tangente à la courbe de $F$ au point d’abscisse $0$.
  4. Montrer que, pour tout $x \geq 0$, $F(x) \leq x$.
  5. Montrer que $F(1) \geq \dfrac{1}{2}$.

indices:
  - |
    La fonction $f : t \mapsto \dfrac{1}{1 + t^4}$ est continue sur $\R$ : $F$ est sa primitive qui s’annule en $0$. Donc $F' = f$, et le signe de $f$ donne les variations de $F$.
  - |
    Pour la question 4, compare $\dfrac{1}{1 + t^4}$ à $1$ et intègre entre $0$ et $x$ (bornes dans l’ordre croissant si $x \geq 0$). Pour la question 5, encadre $1 + t^4$ sur $\interff{0}{1}$.

correction: |
  > **1. Démarche.** $F(x)$ est l’intégrale de $0$ à $x$ d’une fonction continue : c’est donc la primitive de cette fonction qui s’annule en $0$. Sa dérivée est la fonction intégrée.

  **Étape 1 : continuité.** Pour tout réel $t$, $1 + t^4 \geq 1$ : le dénominateur ne s’annule pas. La fonction $f : t \mapsto \dfrac{1}{1 + t^4}$ est donc continue sur $\R$, comme quotient de fonctions continues.

  **Étape 2 : dérivée.** $F$ est alors la primitive de $f$ qui s’annule en $0$ : elle est dérivable sur $\R$ et

  $$
  F'(x) = f(x) = \frac{1}{1 + x^4}.
  $$

  **Conclusion.** $F'(x) > 0$ pour tout réel $x$ : $F$ est strictement croissante sur $\R$.

  > **2. Démarche.** Une intégrale dont les deux bornes sont égales est nulle. La croissance de $F$ donne ensuite le signe de part et d’autre de $0$.

  **Étape 1 : valeur en $0$.** $F(0) = \displaystyle\int_0^0 f(t)\,\mathrm{d}t = 0$.

  **Étape 2 : signe.** $F$ est strictement croissante :

  - si $x < 0$, alors $F(x) < F(0) = 0$ ;
  - si $x > 0$, alors $F(x) > F(0) = 0$.

  **Conclusion.** $F(x)$ a le même signe que $x$.

  > **3. Démarche.** La tangente en $0$ a pour équation $y = F'(0)(x - 0) + F(0)$ : on connaît les deux nombres sans connaître $F$.

  **Étape 1 : les deux nombres.** $F(0) = 0$ et $F'(0) = \dfrac{1}{1 + 0^4} = 1$.

  **Conclusion.** La tangente a pour équation $y = 1 \times (x - 0) + 0$, soit $y = x$.

  > **4. Démarche.** On majore la fonction intégrée par une constante, puis on intègre entre $0$ et $x$ : pour $x \geq 0$, les bornes sont dans l’ordre croissant.

  **Étape 1 : majorer la fonction.** Pour tout réel $t$, $t^4 \geq 0$, donc $1 + t^4 \geq 1$ et $\dfrac{1}{1 + t^4} \leq 1$.

  **Étape 2 : intégrer.** Pour $x \geq 0$, les bornes $0$ et $x$ sont dans l’ordre croissant, donc :

  $$
  F(x) = \int_0^x \frac{1}{1 + t^4}\,\mathrm{d}t \leq \int_0^x 1\,\mathrm{d}t = x.
  $$

  **Conclusion.** Pour tout $x \geq 0$, $F(x) \leq x$ : la courbe de $F$ est sous sa tangente en $0$ sur $\interfo{0}{+\infty}$.

  > **5. Démarche.** On minore cette fois la fonction sur $\interff{0}{1}$ par une constante.

  **Étape 1 : minorer la fonction.** Pour $t \in \interff{0}{1}$, $t^4 \leq 1$, donc $1 + t^4 \leq 2$ et $\dfrac{1}{1 + t^4} \geq \dfrac{1}{2}$.

  **Étape 2 : intégrer.** Les bornes vérifient $0 \leq 1$ :

  $$
  \begin{aligned}
  F(1) &= \int_0^1 \frac{1}{1 + t^4}\,\mathrm{d}t \geq \int_0^1 \frac{1}{2}\,\mathrm{d}t \\
  &= \frac{1}{2}.
  \end{aligned}
  $$

  **Conclusion.** $F(1) \geq \dfrac{1}{2}$. Avec la question 4, on a même $\dfrac{1}{2} \leq F(1) \leq 1$.

  **À retenir.** Si $f$ est continue sur un intervalle contenant $a$, alors $x \mapsto \displaystyle\int_a^x f(t)\,\mathrm{d}t$ est la primitive de $f$ qui s’annule en $a$ : sa dérivée est $f$. On peut ainsi étudier une fonction définie par une intégrale sans jamais la calculer.
---
