---
titre: Le crible de la parabole
type: olympiade
theme: Arithmétique
difficulte: Difficile
duree_estimee: 45
ordre: 3
enonce: |
  Dans un repère, on trace la parabole d’équation $y = x^2$. Pour tous entiers $a \geq 2$ et $b \geq 2$, on relie le point $A(-a\,;\,a^2)$ au point $B(b\,;\,b^2)$ par une droite.

  1. Pour $a = 2$ et $b = 3$, trouver l’équation de la droite $(AB)$ et le point où elle coupe l’axe des ordonnées.
  2. Montrer que, dans le cas général, la droite $(AB)$ coupe l’axe des ordonnées au point d’ordonnée $ab$.
  3. On trace **toutes** ces droites. Quels sont les entiers $n \geq 2$ tels que le point $(0\,;\,n)$ n’est sur aucune droite ?
  4. Combien de droites passent par le point $(0\,;\,36)$ ?
  5. Le point $(0\,;\,2\,027)$ est-il sur l’une des droites ?
  6. Quels sont les points $(0\,;\,n)$ qui sont sur exactement **une** droite ?
indices:
  - |
    Piste générale : le coefficient directeur se simplifie grâce à $b^2 - a^2 = (b - a)(b + a)$. Une fois la question 2 faite, l’exercice parle de multiplications : quels entiers s’écrivent $a \times b$ avec $a$ et $b$ au moins égaux à $2$ ?
  - |
    Plus précis : pour la question 5, il suffit de tester la division par les nombres premiers jusqu’à $45$, car $45^2 = 2\,025$ et $46^2 = 2\,116$. Pour la question 6, compte les droites à l’aide des diviseurs de $n$.
correction: |
  > **1. Démarche.** On calcule le coefficient directeur, puis l’ordonnée à l’origine.

  **Étape 1 : les points.** $A(-2\,;\,4)$ et $B(3\,;\,9)$.

  **Étape 2 : le coefficient directeur.** $\dfrac{9 - 4}{3 - (-2)} = \dfrac{5}{5} = 1$.

  **Étape 3 : l’ordonnée à l’origine.** L’équation est $y = x + p$. Le point $B$ donne $9 = 3 + p$, donc $p = 6$.

  **Conclusion.** La droite a pour équation $y = x + 6$. Elle coupe l’axe des ordonnées au point $(0\,;\,6)$.

  > **2. Démarche.** On refait le même calcul avec $a$ et $b$.

  **Étape 1 : le coefficient directeur.** Comme $a + b \neq 0$ :

  $$
  \begin{aligned}
  \frac{b^2 - a^2}{b - (-a)} &= \frac{(b - a)(b + a)}{b + a} \\
  &= b - a
  \end{aligned}
  $$

  **Étape 2 : l’ordonnée à l’origine.** L’équation est $y = (b - a)x + p$. Le point $B(b\,;\,b^2)$ donne :

  $$
  \begin{aligned}
  p &= b^2 - (b - a)b \\
  &= b^2 - b^2 + ab \\
  &= ab
  \end{aligned}
  $$

  **Conclusion.** La droite $(AB)$ coupe l’axe des ordonnées au point $(0\,;\,ab)$ : elle fait la multiplication à notre place !

  > **3. Démarche.** On traduit : le point $(0\,;\,n)$ est sur une droite exactement quand $n = ab$, avec $a \geq 2$ et $b \geq 2$.

  Un entier $n \geq 2$ qui s’écrit ainsi a un diviseur autre que $1$ et lui-même : il n’est pas premier. Inversement, si $n$ n’est pas premier, il a un diviseur $a$ avec $1 < a < n$, et $n = a \times \dfrac{n}{a}$ avec $\dfrac{n}{a} \geq 2$.

  **Conclusion.** Les points qui ne sont sur aucune droite correspondent exactement aux **nombres premiers**.

  > **4. Démarche.** On cherche tous les couples $(a\,;\,b)$ de produit $36$, avec $a \geq 2$ et $b \geq 2$. L’ordre compte, car $A$ est à gauche et $B$ à droite.

  **Étape 1 : les valeurs de $a$.** $a$ doit être un diviseur de $36$ différent de $1$ et de $36$ : $2$, $3$, $4$, $6$, $9$, $12$ et $18$.

  **Étape 2 : les droites.** Chaque valeur de $a$ donne une seule valeur de $b$, donc une droite. Ces droites sont différentes, car une droite coupe la parabole en deux points au plus.

  **Conclusion.** $7$ droites passent par le point $(0\,;\,36)$.

  > **5. Démarche.** D’après la question 3, il faut savoir si $2\,027$ est premier. S’il ne l’était pas, il aurait un diviseur premier inférieur ou égal à $\sqrt{2\,027}$, donc à $45$.

  **Étape 1 : les diviseurs à tester.** Les nombres premiers jusqu’à $45$ sont $2$, $3$, $5$, $7$, $11$, $13$, $17$, $19$, $23$, $29$, $31$, $37$, $41$ et $43$.

  **Étape 2 : les restes.** Dans la division de $2\,027$ par ces nombres, on trouve, dans l’ordre, les restes $1$, $2$, $2$, $4$, $3$, $12$, $4$, $13$, $3$, $26$, $12$, $29$, $18$ et $6$. Aucun n’est nul.

  **Conclusion.** $2\,027$ est premier : le point $(0\,;\,2\,027)$ n’est sur aucune droite.

  > **6. Démarche.** Comme à la question 4, le nombre de droites est le nombre de diviseurs de $n$ autres que $1$ et $n$. On veut qu’il y en ait exactement un.

  **Étape 1 : une condition nécessaire.** Soit $d$ ce seul diviseur. Alors $\dfrac{n}{d}$ est aussi un diviseur autre que $1$ et $n$, donc $\dfrac{n}{d} = d$ et $n = d^2$. De plus, un diviseur de $d$ autre que $1$ et $d$ diviserait aussi $n$ : il n’y en a pas, donc $d$ est premier.

  **Étape 2 : la réciproque.** Si $d$ est premier, les diviseurs de $d^2$ sont $1$, $d$ et $d^2$. Il y a donc une seule droite, avec $a = b = d$ : elle est horizontale.

  **Conclusion.** Ce sont les points $(0\,;\,n)$ où $n$ est le **carré d’un nombre premier** : $4$, $9$, $25$, $49$, …

  **À retenir.** Un problème de géométrie peut cacher de l’arithmétique. L’étape décisive est la **traduction** : « être sur une droite » devient « s’écrire comme un produit », et tout s’éclaire.
---
