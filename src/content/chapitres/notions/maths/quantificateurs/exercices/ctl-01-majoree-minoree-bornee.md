---
titre: Majorée, minorée, bornée
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - quantificateurs
  - Second degré (Première)
ordre: 1

enonce: |
  On considère les fonctions $f$ et $g$ définies sur $\R$ par $f(x) = \dfrac{4x}{x^2 + 1}$ et $g(x) = x^2 - 2x$.

  **Partie A. La fonction f**

  1. Montrer que $f$ est impaire, c’est-à-dire que $\forall x \in \R,\ f(-x) = -f(x)$.
  2. Montrer que pour tout réel $x$, $2 - f(x) = \dfrac{2(x - 1)^2}{x^2 + 1}$. En déduire que $\forall x \in \R,\ f(x) \leq 2$.
  3. À l’aide des questions 1 et 2, montrer que $\forall x \in \R,\ f(x) \geq -2$. Que peut-on dire de $f$ ?
  4. Montrer que $\exists x \in \R,\ f(x) = 2$. En déduire qu’aucun réel $M < 2$ n’est un majorant de $f$, et écrire cette phrase avec des quantificateurs.

  **Partie B. La fonction g**

  5. Écrire $g(x)$ sous forme canonique. En déduire que $g$ est minorée sur $\R$.
  6. Écrire avec des quantificateurs « $g$ n’est pas majorée sur $\R$ ».
  7. Soit $M$ un réel et $x = |M| + 3$. Montrer que $g(x) \geq x$, puis que $g(x) > M$. Conclure.

  **Partie C. La somme**

  8. On pose $h = f + g$. Montrer que $h$ est minorée sur $\R$, mais qu’elle n’est pas majorée.

indices:
  - |
    Question 2 : réduis $2 - \dfrac{4x}{x^2 + 1}$ au même dénominateur. Question 3 : $f(x) = -f(-x)$, et $f(-x) \leq 2$. Question 4 : essaie $x = 1$.
  - |
    Question 7 : $g(x) = x(x - 2)$ et $x - 2 \geq 1$. Question 8 : $h(x) \geq g(x) - 2$ ; pour un réel $M$, applique la question 7 avec $M + 2$.

correction: |
  > **1. Démarche.** On calcule $f(-x)$ pour un réel quelconque.

  Soit $x$ un réel quelconque :

  $$
  \begin{aligned}
  f(-x) &= \frac{4 \times (-x)}{(-x)^2 + 1} \\
  &= -\frac{4x}{x^2 + 1} \\
  &= -f(x).
  \end{aligned}
  $$

  **Conclusion.** $\forall x \in \R,\ f(-x) = -f(x)$ : $f$ est impaire.

  > **2. Démarche.** On met au même dénominateur, on reconnaît une identité remarquable, puis on étudie le signe.

  **Étape 1 : calcul de $2 - f(x)$.** Soit $x$ un réel quelconque. On met au même dénominateur :

  $$
  \begin{aligned}
  2 - f(x) &= \frac{2(x^2 + 1) - 4x}{x^2 + 1} \\
  &= \frac{2x^2 - 4x + 2}{x^2 + 1} \\
  &= \frac{2(x^2 - 2x + 1)}{x^2 + 1} \\
  &= \frac{2(x - 1)^2}{x^2 + 1}.
  \end{aligned}
  $$

  **Étape 2 : signe.** Le numérateur est positif, et le dénominateur est strictement positif. Donc $2 - f(x) \geq 0$.

  **Conclusion.** $\forall x \in \R,\ f(x) \leq 2$.

  > **3. Démarche.** On applique la question 2 au réel $-x$, puis l’imparité.

  **Étape 1 : appliquer la question 2 à $-x$.** Soit $x$ un réel quelconque. $-x$ est aussi un réel, donc $f(-x) \leq 2$.

  **Étape 2 : utiliser l’imparité.** $f(-x) = -f(x)$, donc $-f(x) \leq 2$. On multiplie par $-1$, ce qui change le sens : $f(x) \geq -2$.

  **Conclusion.** $\forall x \in \R,\ -2 \leq f(x) \leq 2$ : la fonction $f$ est bornée.

  > **4. Démarche.** L’égalité de la question 2 s’annule pour $x = 1$.

  **Étape 1 : la valeur $2$ est atteinte.** D’après la question 2, $2 - f(x) = 0$ quand $x = 1$. En effet, $f(1) = \dfrac{4}{1 + 1} = 2$. Donc $\exists x \in \R,\ f(x) = 2$.

  **Étape 2 : aucun $M < 2$ n’est un majorant.** Soit $M$ un réel tel que $M < 2$. Alors $f(1) = 2 > M$ : $M$ ne majore pas $f$.

  **Conclusion.** Cette phrase s’écrit $\forall M < 2,\ \exists x \in \R,\ f(x) > M$.

  *Remarque :* $2$ est le maximum de $f$, et le plus petit de ses majorants.

  > **5. Démarche.** On fait apparaître le début d’un carré.

  **Étape 1 : forme canonique.**

  $$
  g(x) = x^2 - 2x = (x - 1)^2 - 1.
  $$

  **Étape 2 : minorant.** Pour tout réel $x$, $(x - 1)^2 \geq 0$, donc $g(x) \geq -1$.

  **Conclusion.** $g$ est minorée sur $\R$ par $-1$. C’est même son minimum, atteint en $1$.

  > **6. Démarche.** On nie « $\exists M \in \R,\ \forall x \in \R,\ g(x) \leq M$ ».

  **Étape 1 : « $g$ est majorée ».** $\exists M \in \R,\ \forall x \in \R,\ g(x) \leq M$.

  **Étape 2 : négation.** On échange les deux quantificateurs, et $\leq$ devient $>$.

  **Conclusion.** $\forall M \in \R,\ \exists x \in \R,\ g(x) > M$.

  > **7. Démarche.** On fixe $M$ quelconque et on vérifie que le réel proposé convient.

  **Étape 1 : $g(x) \geq x$.** $|M| \geq 0$, donc $x = |M| + 3 \geq 3$ et $x - 2 \geq 1$. On multiplie cette inégalité par $x > 0$ :

  $$
  g(x) = x(x - 2) \geq x \times 1 = x.
  $$

  **Étape 2 : $g(x) > M$.**

  $$
  g(x) \geq x = |M| + 3 > |M| \geq M.
  $$

  **Conclusion.** Pour tout réel $M$, on a trouvé un réel $x$ tel que $g(x) > M$ : $g$ n’est pas majorée sur $\R$.

  > **8. Démarche.** On additionne les minorants ; pour la non-majoration, on utilise $f \geq -2$ et la question 7.

  **Étape 1 : $h$ est minorée.** Soit $x$ un réel quelconque. D’après les questions 3 et 5, $f(x) \geq -2$ et $g(x) \geq -1$. On additionne :

  $$
  h(x) = f(x) + g(x) \geq -3.
  $$

  $h$ est minorée par $-3$.

  **Étape 2 : $h$ n’est pas majorée.** Soit $M$ un réel quelconque. On applique la question 7 au réel $M + 2$ : il existe un réel $x$ tel que $g(x) > M + 2$. Or $f(x) \geq -2$, donc :

  $$
  \begin{aligned}
  h(x) &= f(x) + g(x) > -2 + M + 2 \\
  &= M.
  \end{aligned}
  $$

  **Conclusion.** $h$ est minorée par $-3$, mais elle n’est pas majorée.

  **À retenir.** Pour montrer qu’une fonction n’est pas majorée, on prend un réel $M$ quelconque et on construit un $x$ qui dépend de $M$. Une propriété déjà démontrée « pour tout $M$ » peut être appliquée à $M + 2$.
---
