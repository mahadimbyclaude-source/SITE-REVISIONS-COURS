---
titre: Compter les chiffres d’un grand nombre
type: application
notion: Logarithme décimal
difficulte: Moyen
ordre: 12

enonce: |
  1. Soit $N \geq 1$ un entier et $k \geq 1$ un entier. Justifier que $N$ s’écrit avec $k$ chiffres si et seulement si $k - 1 \leq \log N < k$.
  2. Combien de chiffres ont les nombres $2^{100}$ et $3^{50}$ ?
  3. Déterminer le plus petit entier $n$ tel que $2^n \geq 10^9$.
  4. Déterminer le plus petit entier $n$ tel que $2^n$ s’écrive avec au moins $100$ chiffres.

indices:
  - |
    Un nombre à $k$ chiffres est compris entre $10^{k-1}$ (inclus) et $10^k$ (exclu). Applique $\log$, qui est strictement croissante.
  - |
    $\log\left(2^{100}\right) = 100\log 2$. Pour les questions 3 et 4, résous une inéquation du type $n\log 2 \geq c$.

correction: |
  > **1. Démarche.** On traduit « avoir $k$ chiffres » par un encadrement entre deux puissances de $10$, puis on applique $\log$. Comme $\log$ est strictement croissante, l’encadrement est conservé.

  **Étape 1 : encadrement.** Le plus petit entier à $k$ chiffres est $10^{k-1}$ (un $1$ suivi de $k - 1$ zéros), et le premier qui a $k + 1$ chiffres est $10^k$. Donc $N$ a $k$ chiffres si et seulement si $10^{k-1} \leq N < 10^k$.

  **Étape 2 : logarithme.** $\log$ est strictement croissante et $\log\left(10^k\right) = k$ :

  $$
  \begin{aligned}
  & 10^{k-1} \leq N < 10^k \\
  \iff\ & k - 1 \leq \log N < k.
  \end{aligned}
  $$

  **Conclusion.** $N$ a $k$ chiffres si et seulement si $k - 1 \leq \log N < k$. Autrement dit, le nombre de chiffres de $N$ est la partie entière de $\log N$, plus $1$.

  > **2. Démarche.** On calcule $\log N$ grâce à la propriété des puissances, puis on lit le nombre de chiffres avec la question 1.

  **Nombre $2^{100}$.** $\log\left(2^{100}\right) = 100\log 2 \approx 30{,}1$. Donc $30 \leq \log\left(2^{100}\right) < 31$, et $k = 31$.

  **Nombre $3^{50}$.** $\log\left(3^{50}\right) = 50\log 3 \approx 23{,}86$. Donc $23 \leq \log\left(3^{50}\right) < 24$, et $k = 24$.

  **Conclusion.** $2^{100}$ a $31$ chiffres et $3^{50}$ a $24$ chiffres.

  > **3. Démarche.** On applique $\log$ aux deux membres pour faire descendre l’exposant $n$, puis on divise par $\log 2 > 0$ sans changer le sens.

  $$
  \begin{aligned}
  2^n \geq 10^9 &\iff \log\left(2^n\right) \geq \log\left(10^9\right) \\
  &\iff n\log 2 \geq 9 \\
  &\iff n \geq \frac{9}{\log 2}.
  \end{aligned}
  $$

  Or $\dfrac{9}{\log 2} \approx 29{,}9$.

  **Conclusion.** Le plus petit entier est $n = 30$.

  *Vérification :* $2^{29} = 536\,870\,912 < 10^9$ et $2^{30} = 1\,073\,741\,824 \geq 10^9$.

  > **4. Démarche.** D’après la question 1, « au moins $100$ chiffres » signifie $\log\left(2^n\right) \geq 99$. On résout cette inéquation comme à la question précédente.

  **Étape 1 : traduction.** $2^n$ a au moins $100$ chiffres si et seulement si $2^n \geq 10^{99}$, c’est-à-dire $\log\left(2^n\right) \geq 99$.

  **Étape 2 : résolution.** $\log 2 > 0$, donc :

  $$
  n\log 2 \geq 99 \iff n \geq \frac{99}{\log 2}.
  $$

  Or $\dfrac{99}{\log 2} \approx 328{,}9$.

  **Conclusion.** Le plus petit entier est $n = 329$.

  *Vérification :* $328\log 2 \approx 98{,}74$ ($99$ chiffres) et $329\log 2 \approx 99{,}04$ ($100$ chiffres).

  **À retenir.** Le logarithme décimal donne l’ordre de grandeur d’un nombre : $\log N$ compte (à peu près) ses chiffres. Il permet de manipuler des nombres trop grands pour la calculatrice, en remplaçant les puissances par des produits.
---
