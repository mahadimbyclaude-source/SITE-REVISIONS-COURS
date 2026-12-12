---
titre: Les équations réciproques
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - second-degre
ordre: 2
enonce: |
  On considère l’équation d’inconnue réelle $x$ :

  $$
  (E) : \quad 2x^4 - 9x^3 + 14x^2 - 9x + 2 = 0.
  $$

  **Partie A — Résoudre $(E)$.**

  1. Vérifier que $0$ n’est pas solution de $(E)$.
  2. Montrer qu’un réel $x \neq 0$ est solution de $(E)$ si et seulement si

     $$
     2\left(x^2 + \frac{1}{x^2}\right) - 9\left(x + \frac{1}{x}\right) + 14 = 0.
     $$

  3. On pose $X = x + \dfrac{1}{x}$. Exprimer $x^2 + \dfrac{1}{x^2}$ en fonction de $X$, puis montrer que $2X^2 - 9X + 10 = 0$.
  4. Résoudre $(E)$.

  **Partie B — Quelles valeurs pour $x + \dfrac{1}{x}$ ?**

  5. Soit $k$ un réel. Montrer que l’équation $x + \dfrac{1}{x} = k$, d’inconnue $x \neq 0$, a des solutions si et seulement si $k \leq -2$ ou $k \geq 2$. Préciser le nombre de solutions selon les valeurs de $k$.

  **Partie C — Une famille d’équations.**

  Pour tout réel $a$, on considère l’équation $(E_a) : x^4 + ax^3 + 2x^2 + ax + 1 = 0$.

  6. Montrer qu’un réel $x$ est solution de $(E_a)$ si et seulement si $x \neq 0$ et $X = x + \dfrac{1}{x}$ vérifie $X(X + a) = 0$.
  7. En déduire, selon les valeurs de $a$, le nombre de solutions de $(E_a)$.
  8. Vérifier le résultat pour $a = -2$ en développant $(x - 1)^2(x^2 + 1)$.
indices:
  - |
    Piste générale : comme $x \neq 0$, on peut diviser l’équation par $x^2$ sans changer ses solutions. Puis développe $X^2 = \left(x + \dfrac{1}{x}\right)^2$ : le terme du milieu vaut $2$.
  - |
    Plus précis : chaque solution $X$ de $2X^2 - 9X + 10 = 0$ donne une équation $x + \dfrac{1}{x} = X$, qui équivaut à $x^2 - Xx + 1 = 0$ (multiplie par $x$). Pour la partie C, la question 5 dit exactement pour quelles valeurs de $X$ cette équation a des solutions.
correction: |
  **Partie A.**

  > **1. Démarche.** On remplace $x$ par $0$.

  Pour $x = 0$, le membre de gauche vaut $2 \neq 0$ : $0$ n’est pas solution.

  > **2. Démarche.** Pour $x \neq 0$, diviser les deux membres par $x^2 \neq 0$ donne une équation équivalente. On regroupe ensuite les termes deux à deux.

  Pour $x \neq 0$ :

  $$
  2x^4 - 9x^3 + 14x^2 - 9x + 2 = 0 \iff 2x^2 - 9x + 14 - \frac{9}{x} + \frac{2}{x^2} = 0 \iff 2\left(x^2 + \frac{1}{x^2}\right) - 9\left(x + \frac{1}{x}\right) + 14 = 0.
  $$

  > **3. Démarche.** On développe $X^2$ avec l’identité remarquable $(u + v)^2 = u^2 + 2uv + v^2$.

  $$
  X^2 = x^2 + 2 \times x \times \frac{1}{x} + \frac{1}{x^2} = x^2 + 2 + \frac{1}{x^2},
  \qquad\text{donc}\qquad
  x^2 + \frac{1}{x^2} = X^2 - 2.
  $$

  L’équation de la question 2 devient $2(X^2 - 2) - 9X + 14 = 0$, soit $2X^2 - 9X + 10 = 0$.

  > **4. Démarche.** On résout l’équation en $X$, puis, pour chaque valeur de $X$, on revient à $x$ en multipliant $x + \dfrac{1}{x} = X$ par $x \neq 0$.

  Pour $2X^2 - 9X + 10 = 0$ : $\Delta = 81 - 80 = 1$, donc $X = \dfrac{9 - 1}{4} = 2$ ou $X = \dfrac{9 + 1}{4} = \dfrac{5}{2}$.

  - $x + \dfrac{1}{x} = 2 \iff x^2 - 2x + 1 = 0 \iff (x - 1)^2 = 0 \iff x = 1$.
  - $x + \dfrac{1}{x} = \dfrac{5}{2} \iff 2x^2 - 5x + 2 = 0$. Le discriminant vaut $25 - 16 = 9$, d’où $x = \dfrac{5 - 3}{4} = \dfrac{1}{2}$ ou $x = \dfrac{5 + 3}{4} = 2$.

  Les solutions de $(E)$ sont $\dfrac{1}{2}$, $1$ et $2$.

  Vérification pour $x = 2$ : $2 \times 16 - 9 \times 8 + 14 \times 4 - 9 \times 2 + 2 = 32 - 72 + 56 - 18 + 2 = 0$.

  Les coefficients de $(E)$ sont symétriques ($2, -9, 14, -9, 2$) : si $x$ est solution, $\dfrac{1}{x}$ l’est aussi. C’est pour cela que $2$ et $\dfrac{1}{2}$ vont ensemble.

  **Partie B.**

  > **5. Démarche.** On transforme l’équation en équation du second degré en multipliant par $x \neq 0$, puis on étudie le signe de son discriminant, qui dépend de $k$.

  Pour $x \neq 0$, $x + \dfrac{1}{x} = k \iff x^2 - kx + 1 = 0$. Comme $0$ n’est jamais solution de $x^2 - kx + 1 = 0$ (le terme constant vaut $1$), les solutions de cette équation sont exactement celles cherchées.

  Son discriminant est $\Delta = k^2 - 4 = (k - 2)(k + 2)$, trinôme en $k$ de racines $-2$ et $2$, positif à l’extérieur des racines :

  - si $k < -2$ ou $k > 2$ : deux solutions ;
  - si $k = -2$ ou $k = 2$ : une solution, $x = \dfrac{k}{2}$, soit $-1$ ou $1$ ;
  - si $-2 < k < 2$ : aucune solution.

  Il y a des solutions si et seulement si $k \leq -2$ ou $k \geq 2$.

  **Partie C.**

  > **6. Démarche.** Même méthode qu’en partie A : on écarte $x = 0$, on divise par $x^2$, puis on remplace $x^2 + \dfrac{1}{x^2}$ par $X^2 - 2$.

  Pour $x = 0$, le membre de gauche vaut $1 \neq 0$. Pour $x \neq 0$, en divisant par $x^2$ :

  $$
  x^2 + ax + 2 + \frac{a}{x} + \frac{1}{x^2} = 0 \iff \left(x^2 + \frac{1}{x^2}\right) + a\left(x + \frac{1}{x}\right) + 2 = 0 \iff X^2 - 2 + aX + 2 = 0 \iff X(X + a) = 0.
  $$

  > **7. Démarche.** $X(X + a) = 0$ donne $X = 0$ ou $X = -a$. Pour chaque valeur, la question 5 (avec $k = 0$, puis $k = -a$) donne le nombre de solutions $x$.

  - $X = 0$ : comme $-2 < 0 < 2$, l’équation $x + \dfrac{1}{x} = 0$ n’a aucune solution.
  - $X = -a$ : l’équation $x + \dfrac{1}{x} = -a$ a deux solutions si $-a < -2$ ou $-a > 2$, c’est-à-dire si $a > 2$ ou $a < -2$ ; une seule si $a = \pm 2$ ; aucune si $-2 < a < 2$.

  Conclusion :

  - si $a < -2$ ou $a > 2$, $(E_a)$ a **deux** solutions ;
  - si $a = -2$, $(E_a)$ a une seule solution, $x = 1$ ; si $a = 2$, une seule solution, $x = -1$ ;
  - si $-2 < a < 2$, $(E_a)$ n’a **aucune** solution.

  > **8. Démarche.** On développe, on compare avec $(E_{-2})$, puis on lit les solutions sur la forme factorisée.

  $$
  (x - 1)^2(x^2 + 1) = (x^2 - 2x + 1)(x^2 + 1) = x^4 + x^2 - 2x^3 - 2x + x^2 + 1 = x^4 - 2x^3 + 2x^2 - 2x + 1.
  $$

  C’est bien le membre de gauche de $(E_{-2})$. Comme $x^2 + 1 > 0$, le produit est nul si et seulement si $x = 1$ : une seule solution, comme annoncé.

  **À retenir.** Une équation de degré $4$ à coefficients symétriques se ramène au second degré : on divise par $x^2$, puis on pose $X = x + \dfrac{1}{x}$. Après un changement d’inconnue, il faut toujours **revenir** à l’inconnue de départ, et se demander quelles valeurs de $X$ donnent vraiment des solutions $x$ : ici, seulement $X \leq -2$ ou $X \geq 2$.
---
