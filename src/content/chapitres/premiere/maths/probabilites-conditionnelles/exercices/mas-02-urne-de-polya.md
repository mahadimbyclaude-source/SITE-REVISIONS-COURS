---
titre: L’urne qui se renforce
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - probabilites-conditionnelles
ordre: 2
enonce: |
  Une urne contient au départ une boule rouge et une boule bleue. On répète l’opération suivante : on tire une boule au hasard, on note sa couleur, puis on la remet dans l’urne **avec une boule supplémentaire de la même couleur**. Pour tout entier $k \geq 1$, on note $R_k$ l’événement « la $k$-ième boule tirée est rouge ».

  1. Construire l’arbre pondéré des deux premiers tirages, puis calculer $P(R_2)$.
  2. Calculer $P_{R_2}(R_1)$. Les événements $R_1$ et $R_2$ sont-ils indépendants ? Interpréter.
  3. Prolonger l’arbre avec un troisième tirage, puis calculer $P(R_3)$.
  4. Pour $k = 0$, $1$, $2$ et $3$, calculer la probabilité d’obtenir exactement $k$ boules rouges lors des trois premiers tirages. Que remarque-t-on ?
  5. Sachant que la troisième boule tirée est rouge, quelle est la probabilité que les deux premières l’aient été aussi ?
  6. Soit $n \geq 1$ un entier. On note $E_n$ l’événement « les $n$ premières boules tirées sont rouges ».
     1. Combien l’urne contient-elle de boules juste avant le $k$-ième tirage ? Montrer que $P(E_n) = \dfrac{1}{n + 1}$.
     2. Calculer $P_{E_n}(R_{n+1})$, puis déterminer le plus petit entier $n$ tel que cette probabilité dépasse $0{,}99$.
indices:
  - |
    Piste générale : la composition de l’urne change après chaque tirage. Sur chaque branche, écris d’abord la composition de l’urne (nombre de rouges et de bleues), puis la probabilité de tirer une rouge. La probabilité d’un chemin est le produit des probabilités de ses branches.
  - |
    Plus précis : après deux tirages, l’urne contient $4$ boules : $3$ rouges si on a tiré deux rouges, $2$ rouges si on a tiré une rouge et une bleue (dans un ordre ou dans l’autre), $1$ rouge sinon. Pour la question 6, si les $k - 1$ premières boules sont rouges, l’urne contient $k$ rouges et $1$ bleue avant le $k$-ième tirage : la probabilité de $E_n$ est un produit qui se simplifie en cascade.
correction: |
  > **1. Démarche.** Avant chaque tirage, on écrit la composition de l’urne ; la probabilité d’une branche est le nombre de boules de la bonne couleur divisé par le nombre total. Puis on applique la formule des probabilités totales.

  **Étape 1 : l’arbre pondéré.**

  - Premier tirage (une rouge, une bleue) : $R_1$ avec $\dfrac{1}{2}$, et $\overline{R_1}$ avec $\dfrac{1}{2}$.
  - Après $R_1$ (deux rouges, une bleue) : $R_2$ avec $\dfrac{2}{3}$, et $\overline{R_2}$ avec $\dfrac{1}{3}$.
  - Après $\overline{R_1}$ (une rouge, deux bleues) : $R_2$ avec $\dfrac{1}{3}$, et $\overline{R_2}$ avec $\dfrac{2}{3}$.

  **Étape 2 : formule des probabilités totales.**

  $$
  \begin{aligned}
  P(R_2) &= \frac{1}{2} \times \frac{2}{3} + \frac{1}{2} \times \frac{1}{3} \\
  &= \frac{1}{3} + \frac{1}{6} \\
  &= \frac{1}{2}.
  \end{aligned}
  $$

  Surprise : la composition de l’urne change, et pourtant $P(R_2) = P(R_1)$.

  > **2. Démarche.** On connaît le résultat du deuxième tirage et on cherche celui du premier : on remonte l’arbre. Puis on compare $P(R_1 \cap R_2)$ et $P(R_1) \times P(R_2)$.

  **Étape 1 : probabilité conditionnelle.**

  $$
  \begin{aligned}
  P_{R_2}(R_1) &= \frac{P(R_1 \cap R_2)}{P(R_2)} \\
  &= \frac{\frac{1}{3}}{\frac{1}{2}} \\
  &= \frac{2}{3}.
  \end{aligned}
  $$

  **Étape 2 : indépendance.** $P(R_1) \times P(R_2) = \dfrac{1}{4}$ alors que $P(R_1 \cap R_2) = \dfrac{1}{3}$ : les événements ne sont **pas indépendants**.

  Interprétation : tirer une rouge au premier tirage ajoute une rouge, ce qui favorise une rouge au deuxième. Réciproquement, savoir que la deuxième boule est rouge rend plus probable que la première l’ait été.

  > **3. Démarche.** On prolonge chacun des quatre chemins. Les chemins qui ont la même composition d’urne donnent la même probabilité pour le troisième tirage. Puis on additionne les quatre chemins qui mènent à $R_3$.

  **Étape 1 : les quatre chemins.** On suit l’arbre. Probabilités des chemins après deux tirages, et composition de l’urne :

  - $R_1 \cap R_2$ : $\dfrac{1}{2} \times \dfrac{2}{3} = \dfrac{1}{3}$ ; trois rouges et une bleue, donc $R_3$ avec $\dfrac{3}{4}$.
  - $R_1 \cap \overline{R_2}$ : $\dfrac{1}{2} \times \dfrac{1}{3} = \dfrac{1}{6}$ ; deux rouges et deux bleues, donc $R_3$ avec $\dfrac{1}{2}$.
  - $\overline{R_1} \cap R_2$ : $\dfrac{1}{2} \times \dfrac{1}{3} = \dfrac{1}{6}$ ; deux rouges et deux bleues, donc $R_3$ avec $\dfrac{1}{2}$.
  - $\overline{R_1} \cap \overline{R_2}$ : $\dfrac{1}{2} \times \dfrac{2}{3} = \dfrac{1}{3}$ ; une rouge et trois bleues, donc $R_3$ avec $\dfrac{1}{4}$.

  **Étape 2 : formule des probabilités totales.**

  $$
  \begin{aligned}
  P(R_3) &= \frac{1}{3} \times \frac{3}{4} + \frac{1}{6} \times \frac{1}{2} + \frac{1}{6} \times \frac{1}{2} + \frac{1}{3} \times \frac{1}{4} \\
  &= \frac{3}{12} + \frac{1}{12} + \frac{1}{12} + \frac{1}{12} \\
  &= \frac{1}{2}.
  \end{aligned}
  $$

  **Conclusion.** $P(R_3) = \dfrac{1}{2}$, comme pour les deux premiers tirages.

  > **4. Démarche.** On repère les chemins complets (trois tirages) qui comptent exactement $k$ rouges, on calcule la probabilité de chacun en multipliant, puis on additionne.

  On note $R$ une boule rouge et $B$ une boule bleue. À chaque tirage, on tient compte de la boule ajoutée.

  **Étape 1 : trois rouges ($k = 3$).** Il y a un seul chemin :

  $$
  \frac{1}{2} \times \frac{2}{3} \times \frac{3}{4} = \frac{1}{4}.
  $$

  **Étape 2 : aucune rouge ($k = 0$).** Par symétrie entre les deux couleurs, on obtient aussi $\dfrac{1}{4}$.

  **Étape 3 : une seule rouge ($k = 1$).** Il y a trois chemins, selon le rang de la rouge :

  - $RBB$ : $\dfrac{1}{2} \times \dfrac{1}{3} \times \dfrac{2}{4} = \dfrac{1}{12}$ ;
  - $BRB$ : $\dfrac{1}{2} \times \dfrac{1}{3} \times \dfrac{2}{4} = \dfrac{1}{12}$ ;
  - $BBR$ : $\dfrac{1}{2} \times \dfrac{2}{3} \times \dfrac{1}{4} = \dfrac{1}{12}$.

  Le total est $\dfrac{3}{12} = \dfrac{1}{4}$.

  **Étape 4 : deux rouges ($k = 2$).** Par symétrie avec le cas précédent, il y a trois chemins de probabilité $\dfrac{1}{12}$, donc le total est encore $\dfrac{1}{4}$.

  **Conclusion.** Les quatre valeurs possibles du nombre de rouges sont **également probables**.

  *Remarque :* deux chemins qui ont le même nombre de rouges ont la même probabilité. Seul compte le nombre de rouges, pas leur ordre.

  > **5. Démarche.** On cherche $P_{R_3}(R_1 \cap R_2)$ : on divise la probabilité de l’intersection par celle de l’événement connu.

  $R_1 \cap R_2 \cap R_3$ est le chemin « trois rouges », de probabilité $\dfrac{1}{4}$. Donc

  $$
  \begin{aligned}
  P_{R_3}(R_1 \cap R_2) &= \frac{P(R_1 \cap R_2 \cap R_3)}{P(R_3)} \\
  &= \frac{\frac{1}{4}}{\frac{1}{2}} \\
  &= \frac{1}{2}.
  \end{aligned}
  $$

  > **6.a. Démarche.** Chaque tirage ajoute une boule. Si les tirages précédents ont tous donné une rouge, on connaît la composition exacte de l’urne. La probabilité de $E_n$ est le produit des probabilités le long du chemin « que des rouges » (formule des probabilités composées).

  **Étape 1 : nombre de boules dans l’urne.** Au départ, l’urne contient $2$ boules ; juste avant le $k$-ième tirage, $k - 1$ boules ont été ajoutées : elle en contient $k + 1$.

  **Étape 2 : multiplier les probabilités le long du chemin.** Si les $k - 1$ premières boules sont rouges, l’urne contient alors $k$ rouges et $1$ bleue, et la probabilité de tirer une rouge est $\dfrac{k}{k + 1}$. Donc

  $$
  \begin{aligned}
  P(E_n) &= \frac{1}{2} \times \frac{2}{3} \times \frac{3}{4} \times \cdots \times \frac{n}{n + 1} \\
  &= \frac{1}{n + 1},
  \end{aligned}
  $$

  car chaque numérateur se simplifie avec le dénominateur précédent.

  **Conclusion.** $P(E_n) = \dfrac{1}{n + 1}$.

  > **6.b. Démarche.** Si $E_n$ est réalisé, on connaît la composition de l’urne avant le tirage $n + 1$ : la probabilité conditionnelle se lit directement. Puis on résout une inéquation du premier degré en $n$.

  Si les $n$ premières boules sont rouges, l’urne contient $n + 1$ rouges et $1$ bleue, donc

  $$
  P_{E_n}(R_{n+1}) = \frac{n + 1}{n + 2}.
  $$

  $$
  \begin{aligned}
  & \frac{n + 1}{n + 2} > 0{,}99 \\
  \iff\ & n + 1 > 0{,}99n + 1{,}98 \\
  \iff\ & 0{,}01n > 0{,}98 \\
  \iff\ & n > 98.
  \end{aligned}
  $$

  Le plus petit entier cherché est $n = 99$ : après $99$ rouges de suite, la boule suivante est rouge avec une probabilité supérieure à $0{,}99$.

  **À retenir.** Quand la composition de l’urne dépend des tirages précédents, on écrit la composition sur chaque branche de l’arbre avant de calculer la probabilité. Les tirages successifs ne sont alors pas indépendants, et l’on peut « remonter le temps » avec $P_B(A) = \dfrac{P(A \cap B)}{P(B)}$. Un produit de fractions $\dfrac{1}{2} \times \dfrac{2}{3} \times \cdots$ se simplifie souvent en cascade.
---
