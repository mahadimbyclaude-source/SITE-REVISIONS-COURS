---
titre: Fonction majorée, fonction minorée
type: application
notion: Plusieurs quantificateurs
difficulte: Moyen
ordre: 7

enonce: |
  On considère les fonctions $f$ et $g$ définies sur $\R$ par $f(x) = 3 - x^2$ et $g(x) = \dfrac{1}{1 + x^2}$.

  1. Montrer que $\forall x \in \R,\ f(x) \leq 3$. La fonction $f$ est-elle majorée sur $\R$ ?
  2. Écrire avec des quantificateurs la phrase « $f$ n’est pas minorée sur $\R$ ».
  3. Soit $m$ un réel. On pose $x = |m| + 2$. Montrer que $x^2 \geq 2x$, puis que $f(x) < m$. Conclure.
  4. Montrer que la fonction $g$ est bornée sur $\R$.

indices:
  - |
    $f$ est minorée si $\exists m \in \R,\ \forall x \in \R,\ f(x) \geq m$ ; on écrit la négation en échangeant les quantificateurs.
  - |
    Question 3 : $x \geq 2$, donc $x^2 = x \times x \geq 2x$. Puis $2x = 2|m| + 4 > 3 + |m| \geq 3 - m$. Question 4 : encadre d’abord $1 + x^2$.

correction: |
  > **1. Démarche.** On compare $f(x)$ à $3$ pour un réel quelconque.

  **Étape 1 : inégalité.** Soit $x$ un réel quelconque. $x^2 \geq 0$, donc $-x^2 \leq 0$ et $3 - x^2 \leq 3$. Ainsi $f(x) \leq 3$.

  **Conclusion.** $\forall x \in \R,\ f(x) \leq 3$ : la fonction $f$ est majorée sur $\R$ par $3$.

  *Remarque :* $f(0) = 3$, donc $3$ est même le maximum de $f$.

  > **2. Démarche.** On nie « $\exists m \in \R,\ \forall x \in \R,\ f(x) \geq m$ ».

  **Étape 1 : « $f$ est minorée ».** $\exists m \in \R,\ \forall x \in \R,\ f(x) \geq m$.

  **Étape 2 : négation.** On échange les deux quantificateurs, et $\geq$ devient $<$.

  **Conclusion.** $\forall m \in \R,\ \exists x \in \R,\ f(x) < m$.

  > **3. Démarche.** On fixe $m$ quelconque, on construit $x$ en fonction de $m$, puis on vérifie.

  **Étape 1 : $x^2 \geq 2x$.** $|m| \geq 0$, donc $x = |m| + 2 \geq 2$. On multiplie par $x > 0$ : $x^2 \geq 2x$.

  **Étape 2 : $x^2 > 3 - m$.** On utilise $|m| \geq -m$ :

  $$
  \begin{aligned}
  x^2 &\geq 2x \\
  &= 2|m| + 4 \\
  &\geq |m| + 4 \\
  &\geq -m + 4 \\
  &> 3 - m.
  \end{aligned}
  $$

  **Étape 3 : $f(x) < m$.**

  $$
  \begin{aligned}
  x^2 > 3 - m &\iff m > 3 - x^2 \\
  &\iff f(x) < m.
  \end{aligned}
  $$

  **Conclusion.** Pour tout réel $m$, on a trouvé un réel $x$ tel que $f(x) < m$ : $f$ n’est pas minorée sur $\R$.

  > **4. Démarche.** On encadre le dénominateur, puis on passe à l’inverse.

  **Étape 1 : dénominateur.** Soit $x$ un réel quelconque. $x^2 \geq 0$, donc $1 + x^2 \geq 1$.

  **Étape 2 : inverse.** La fonction inverse est décroissante sur $\interoo{0}{+\infty}$ : $\dfrac{1}{1 + x^2} \leq \dfrac{1}{1} = 1$. De plus, l’inverse d’un nombre strictement positif est strictement positif. Donc :

  $$
  0 < g(x) \leq 1.
  $$

  **Conclusion.** $g$ est minorée par $0$ et majorée par $1$ : elle est bornée sur $\R$.

  **À retenir.** Pour montrer qu’une fonction n’est pas minorée, on prend un réel $m$ quelconque et on fabrique un $x$, qui dépend de $m$, tel que $f(x) < m$.
---
