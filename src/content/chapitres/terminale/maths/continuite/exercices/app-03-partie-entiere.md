---
titre: La fonction partie entière
type: application
notion: Continuité en un point
difficulte: Facile
ordre: 3

enonce: |
  Pour tout réel $x$, la **partie entière** de $x$, notée $E(x)$, est le plus grand entier inférieur ou égal à $x$.

  1. Calculer $E(2,7)$, $E(3)$, $E(-0,5)$ et $E(-2)$.
  2. Donner l’expression de $E(x)$ pour $x \in \interfo{0}{1}$, puis pour $x \in \interfo{1}{2}$.
  3. En déduire $\lim\limits_{x \to 1^-} E(x)$ et $\lim\limits_{x \to 1^+} E(x)$. La fonction $E$ est-elle continue en $1$ ?
  4. On a $E(0) = 0$ et $E(1) = 1$. L’équation $E(x) = \dfrac{1}{2}$ a-t-elle une solution dans $\interff{0}{1}$ ? Cela contredit-il le théorème des valeurs intermédiaires ?

indices:
  - |
    Attention aux nombres négatifs : $-0,5$ est compris entre $-1$ et $0$, et le plus grand entier inférieur ou égal à $-0,5$ est $-1$.
  - |
    Question 4 : quelles valeurs la fonction $E$ peut-elle prendre ? Relis les hypothèses du théorème.

correction: |
  > **1. Démarche.** Pour chaque nombre, on cherche le plus grand entier qui ne le dépasse pas. Attention aux nombres négatifs : on va vers la gauche sur la droite graduée.

  - $2 \leq 2{,}7 < 3$, donc $E(2{,}7) = 2$.
  - $3 \leq 3 < 4$, donc $E(3) = 3$.
  - $-1 \leq -0{,}5 < 0$, donc $E(-0{,}5) = -1$ (et non $0$).
  - $-2 \leq -2 < -1$, donc $E(-2) = -2$.

  > **2. Démarche.** Entre deux entiers consécutifs, le plus grand entier qui ne dépasse pas $x$ ne change pas : la fonction est constante.

  - Si $0 \leq x < 1$, le plus grand entier inférieur ou égal à $x$ est $0$ : $E(x) = 0$.
  - Si $1 \leq x < 2$, c’est $1$ : $E(x) = 1$.

  > **3. Démarche.** À gauche de $1$, on utilise le premier intervalle ; à droite, le second. On compare ensuite avec $E(1)$.

  **Étape 1 : limites.**

  $$
  \begin{aligned}
  \lim_{x \to 1^-} E(x) &= \lim_{x \to 1^-} 0 = 0 \\
  \lim_{x \to 1^+} E(x) &= \lim_{x \to 1^+} 1 = 1
  \end{aligned}
  $$

  **Étape 2 : comparaison.** $E(1) = 1$. La limite à gauche ($0$) est différente de $E(1)$.

  **Conclusion.** $E$ n’est pas continue en $1$. Sa courbe fait un saut d’une unité en $x = 1$, et il se passe la même chose en chaque entier.

  > **4. Démarche.** On regarde quelles valeurs prend $E$, puis on vérifie les hypothèses du théorème des valeurs intermédiaires.

  **Étape 1 : l’équation.** $E(x)$ est toujours un entier, et $\dfrac{1}{2}$ n’en est pas un. L’équation $E(x) = \dfrac{1}{2}$ n’a donc aucune solution, ni dans $\interff{0}{1}$, ni ailleurs.

  **Étape 2 : le théorème.** Pourtant, $\dfrac{1}{2}$ est bien compris entre $E(0) = 0$ et $E(1) = 1$. Mais le théorème demande que la fonction soit **continue** sur $\interff{0}{1}$. Or $E$ n’est pas continue en $1$ (question 3).

  **Conclusion.** Il n’y a pas de contradiction : le théorème des valeurs intermédiaires ne s’applique pas ici.

  **À retenir.** L’hypothèse de continuité n’est pas une formalité : sans elle, une fonction peut « sauter » par-dessus une valeur. On doit toujours l’écrire avant d’utiliser le théorème.
---
