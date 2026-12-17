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

  Soit $x \in \R$ : $f(-x) = \dfrac{-4x}{(-x)^2 + 1} = -\dfrac{4x}{x^2 + 1} = -f(x)$. Donc $f$ est impaire.

  > **2. Démarche.** On met au même dénominateur, on reconnaît une identité remarquable, puis on étudie le signe.

  Soit $x \in \R$ : $2 - f(x) = \dfrac{2x^2 + 2 - 4x}{x^2 + 1} = \dfrac{2(x^2 - 2x + 1)}{x^2 + 1} = \dfrac{2(x - 1)^2}{x^2 + 1}$. Le numérateur est positif et le dénominateur strictement positif, donc $2 - f(x) \geq 0$, soit $f(x) \leq 2$.

  > **3. Démarche.** On applique la question 2 au réel $-x$, puis l’imparité.

  Soit $x \in \R$ : d’après la question 2 appliquée à $-x$, $f(-x) \leq 2$. Or $f(-x) = -f(x)$, donc $-f(x) \leq 2$, c’est-à-dire $f(x) \geq -2$. La fonction $f$ est minorée par $-2$ et majorée par $2$ : elle est bornée.

  > **4. Démarche.** L’égalité de la question 2 s’annule pour $x = 1$.

  $f(1) = \dfrac{4}{2} = 2$, donc $\exists x \in \R,\ f(x) = 2$. Si $M < 2$, alors $f(1) = 2 > M$, donc $M$ n’est pas un majorant. Avec des quantificateurs : $\forall M < 2,\ \exists x \in \R,\ f(x) > M$. Le réel $2$ est donc le plus petit des majorants de $f$ : c’est son maximum.

  > **5. Démarche.** On fait apparaître le début d’un carré.

  $g(x) = x^2 - 2x = (x - 1)^2 - 1 \geq -1$ pour tout réel $x$ : $g$ est minorée par $-1$ (c’est son minimum, atteint en $1$).

  > **6. Démarche.** On nie « $\exists M \in \R,\ \forall x \in \R,\ g(x) \leq M$ ».

  $\forall M \in \R,\ \exists x \in \R,\ g(x) > M$.

  > **7. Démarche.** On fixe $M$ quelconque et on vérifie que le réel proposé convient.

  On a $x = |M| + 3 \geq 3$, donc $x - 2 \geq 1$ et $g(x) = x(x - 2) \geq x \times 1 = x$. Ainsi $g(x) \geq |M| + 3 > |M| \geq M$. Pour tout réel $M$, on a trouvé un réel $x$ tel que $g(x) > M$ : $g$ n’est pas majorée.

  > **8. Démarche.** On additionne les minorants ; pour la non-majoration, on utilise $f \geq -2$ et la question 7.

  Soit $x \in \R$ : $h(x) = f(x) + g(x) \geq -2 + (-1) = -3$, donc $h$ est minorée par $-3$.

  Soit $M \in \R$. D’après la question 7 appliquée au réel $M + 2$, il existe $x$ tel que $g(x) > M + 2$. Alors $h(x) = f(x) + g(x) \geq -2 + g(x) > M$. Donc $\forall M \in \R,\ \exists x \in \R,\ h(x) > M$ : $h$ n’est pas majorée.

  **À retenir.** Pour montrer qu’une fonction n’est pas majorée, on prend un réel $M$ quelconque et on construit un $x$ qui dépend de $M$. Une propriété déjà démontrée « pour tout $M$ » peut être appliquée à $M + 2$.
---
