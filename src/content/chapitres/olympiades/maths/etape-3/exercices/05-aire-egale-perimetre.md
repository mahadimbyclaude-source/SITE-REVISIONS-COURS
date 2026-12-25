---
titre: Aire égale périmètre
type: olympiade
theme: Arithmétique
difficulte: Moyen
duree_estimee: 25
ordre: 5
enonce: |
  Un rectangle a pour côtés deux entiers strictement positifs $a$ et $b$, avec $a \leq b$. On cherche les rectangles dont l’aire et le périmètre sont égaux (l’unité étant le centimètre).

  1. Vérifier que le rectangle de côtés $3$ et $6$ convient.
  2. Montrer que l’aire et le périmètre sont égaux si et seulement si $(a - 2)(b - 2) = 4$.
  3. En déduire tous les rectangles qui conviennent.
  4. Trouver tous les rectangles à côtés entiers dont l’aire vaut le **double** du périmètre.
indices:
  - |
    Piste générale : écris l’égalité, mets tout du même côté, puis cherche à factoriser. Développe $(a - 2)(b - 2)$ pour voir ce qu’il manque.
  - |
    Plus précis : pour la question 3, $a - 2$ et $b - 2$ sont deux entiers dont le produit vaut $4$ : fais la liste. N’oublie pas les entiers négatifs. Pour la question 4, essaie $(a - 4)(b - 4)$.
correction: |
  > **1. Démarche.** On calcule l’aire et le périmètre.

  L’aire vaut $3 \times 6 = 18$ et le périmètre vaut $2(3 + 6) = 18$.

  **Conclusion.** Ce rectangle convient.

  > **2. Démarche.** On écrit l’égalité $ab = 2(a + b)$ et on ajoute une constante bien choisie pour pouvoir factoriser.

  $$
  \begin{aligned}
  & ab = 2a + 2b \\
  \iff\ & ab - 2a - 2b = 0 \\
  \iff\ & ab - 2a - 2b + 4 = 4 \\
  \iff\ & (a - 2)(b - 2) = 4
  \end{aligned}
  $$

  **Conclusion.** L’aire et le périmètre sont égaux si et seulement si $(a - 2)(b - 2) = 4$.

  > **3. Démarche.** On cherche deux entiers dont le produit vaut $4$. On traite d’abord les négatifs, puis les positifs.

  **Étape 1 : les facteurs négatifs.** Comme $a \geq 1$ et $b \geq 1$, on a $a - 2 \geq -1$ et $b - 2 \geq -1$. Si les deux sont négatifs, ils valent $-1$ et leur produit vaut $1$ : cela ne convient pas.

  **Étape 2 : les facteurs positifs.** Comme $a - 2 \leq b - 2$, il y a deux possibilités :

  - $a - 2 = 1$ et $b - 2 = 4$ : $a = 3$ et $b = 6$ ;
  - $a - 2 = 2$ et $b - 2 = 2$ : $a = 4$ et $b = 4$.

  **Conclusion.** Il y a exactement deux rectangles : celui de côtés $3$ et $6$, et le carré de côté $4$.

  > **4. Démarche.** On écrit $ab = 4(a + b)$ et on factorise de la même façon.

  **Étape 1 : factoriser.**

  $$
  \begin{aligned}
  & ab = 4a + 4b \\
  \iff\ & ab - 4a - 4b + 16 = 16 \\
  \iff\ & (a - 4)(b - 4) = 16
  \end{aligned}
  $$

  **Étape 2 : les facteurs négatifs.** On a $a - 4 \geq -3$ et $b - 4 \geq -3$. Si les deux sont négatifs, leur produit vaut au plus $9$ : cela ne convient pas.

  **Étape 3 : les facteurs positifs.** On a $16 = 1 \times 16 = 2 \times 8 = 4 \times 4$ :

  - $a = 5$ et $b = 20$ ;
  - $a = 6$ et $b = 12$ ;
  - $a = 8$ et $b = 8$.

  **Conclusion.** Il y a trois rectangles : $5$ sur $20$, $6$ sur $12$ et $8$ sur $8$.

  *Vérification :* pour $5$ sur $20$, l’aire est $100$ et le périmètre est $50$.

  **À retenir.** Une équation à **deux** inconnues peut avoir très peu de solutions si l’on cherche des entiers. La méthode : factoriser pour obtenir « produit = nombre », puis faire la liste des diviseurs.
---
