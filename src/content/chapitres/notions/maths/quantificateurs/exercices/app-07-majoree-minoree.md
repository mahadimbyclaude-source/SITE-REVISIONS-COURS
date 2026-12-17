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

  Soit $x \in \R$ : $f(x) = 3 - x^2 \leq 3$, car $x^2 \geq 0$. Donc $f$ est majorée sur $\R$, par $3$ (et $3$ est même son maximum, atteint en $0$).

  > **2. Démarche.** On nie « $\exists m \in \R,\ \forall x \in \R,\ f(x) \geq m$ ».

  $\forall m \in \R,\ \exists x \in \R,\ f(x) < m$ : quel que soit le réel $m$, la courbe passe en dessous de la droite d’équation $y = m$.

  > **3. Démarche.** On fixe $m$ quelconque, on construit $x$ en fonction de $m$, puis on vérifie.

  Comme $x = |m| + 2 \geq 2$, on a $x^2 = x \times x \geq 2x = 2|m| + 4$. Or $2|m| + 4 > |m| + 3$ et $|m| + 3 \geq 3 - m$ (car $|m| \geq -m$). Donc $x^2 > 3 - m$, c’est-à-dire $f(x) = 3 - x^2 < m$.

  Ainsi, pour tout réel $m$, il existe un réel $x$ tel que $f(x) < m$ : $f$ n’est pas minorée sur $\R$.

  > **4. Démarche.** On encadre le dénominateur, puis on passe à l’inverse.

  Soit $x \in \R$ : $1 + x^2 \geq 1 > 0$, donc $0 < \dfrac{1}{1 + x^2} \leq 1$. Ainsi $g$ est minorée par $0$ et majorée par $1$ : elle est bornée.

  **À retenir.** Pour montrer qu’une fonction n’est pas minorée, on prend un réel $m$ quelconque et on fabrique un $x$, qui dépend de $m$, tel que $f(x) < m$.
---
