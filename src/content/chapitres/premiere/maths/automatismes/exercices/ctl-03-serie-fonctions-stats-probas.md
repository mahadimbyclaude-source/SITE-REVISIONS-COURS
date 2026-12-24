---
titre: Série 3 — fonctions, statistiques et probabilités
type: controle
difficulte: Moyen
duree_estimee: 15
chapitres_mobilises:
  - automatismes
ordre: 3

enonce: |
  Sans calculatrice, répondre à chaque question.

  1. Soit $f(x) = -3x + 5$. Calculer $f(2)$.
  2. Déterminer l’antécédent de $8$ par $f$.
  3. Déterminer l’expression de la fonction affine dont la droite passe par $(0\,;\,2)$ et $(4\,;\,-2)$.
  4. Factoriser $x^2 - 4x + 3$ puis donner sa forme canonique.
  5. Dériver $g(x) = 3x^2 - 5x + 1$.
  6. Calculer la moyenne et la médiane de la série $2$ ; $4$ ; $4$ ; $6$ ; $9$.
  7. Une urne contient $3$ boules rouges et $2$ boules bleues. On tire deux boules sans remise. Quelle est la probabilité de tirer deux rouges ?
  8. Deux événements indépendants $A$ et $B$ vérifient $P(A) = 0{,}3$ et $P(B) = 0{,}5$. Calculer $P(A \cap B)$ puis $P(A \cup B)$.
  9. Une suite arithmétique a pour premier terme $u_0 = 4$ et pour raison $3$. Calculer $u_{10}$.
  10. Une suite géométrique a pour premier terme $v_0 = 2$ et pour raison $3$. Calculer $v_4$.

indices:
  - |
    Piste générale : pour une suite arithmétique $u_n = u_0 + nr$, pour une suite géométrique $v_n = v_0 \times q^n$.
  - |
    Plus précis : pour la 7, la probabilité de la première rouge est $\dfrac{3}{5}$ et il reste ensuite $4$ boules dont $2$ rouges.

correction: |
  > **1. Démarche.** On cherche l’image de $2$ : on remplace $x$ par $2$.

  $$
  f(2) = -3 \times 2 + 5 = -6 + 5 = -1.
  $$

  > **2. Démarche.** On cherche l’antécédent de $8$ : on résout $f(x) = 8$.

  $$
  \begin{aligned}
  & -3x + 5 = 8 \\
  \iff\ & -3x = 3 \\
  \iff\ & x = -1.
  \end{aligned}
  $$

  L’antécédent de $8$ est $-1$. *Vérification :* $f(-1) = 3 + 5 = 8$.

  > **3. Démarche.** On cherche $m$ et $p$ tels que la fonction s’écrive $x \mapsto mx + p$. Le point d’abscisse $0$ donne directement l’ordonnée à l’origine $p$.

  La droite passe par $(0\,;\,2)$, donc $p = 2$. Son coefficient directeur est

  $$
  m = \frac{-2 - 2}{4 - 0} = \frac{-4}{4} = -1.
  $$

  La fonction est $x \mapsto -x + 2$. *Vérification :* pour $x = 4$, on trouve $-4 + 2 = -2$.

  > **4. Démarche.** Pour factoriser, on cherche deux nombres de somme $4$ et de produit $3$. Pour la forme canonique, on fait apparaître le carré $(x - 2)^2 = x^2 - 4x + 4$.

  Les nombres $1$ et $3$ ont pour somme $4$ et pour produit $3$ : ce sont les racines. Donc

  $$
  x^2 - 4x + 3 = (x - 1)(x - 3).
  $$

  De plus, $x^2 - 4x = (x - 2)^2 - 4$, donc

  $$
  \begin{aligned}
  x^2 - 4x + 3 &= (x - 2)^2 - 4 + 3 \\
  &= (x - 2)^2 - 1.
  \end{aligned}
  $$

  > **5. Démarche.** On dérive terme à terme : $(x^2)' = 2x$, $(x)' = 1$ et la dérivée d’une constante est nulle.

  $$
  g'(x) = 3 \times 2x - 5 \times 1 + 0 = 6x - 5.
  $$

  > **6. Démarche.** La moyenne est la somme des valeurs divisée par leur nombre. La médiane est la valeur du milieu de la série ordonnée.

  La moyenne est $\dfrac{2 + 4 + 4 + 6 + 9}{5} = \dfrac{25}{5} = 5$.

  Les $5$ valeurs sont déjà rangées : la médiane est la $3^{\text{e}}$, donc elle vaut $4$.

  > **7. Démarche.** On tire sans remise : le contenu de l’urne change après le premier tirage. On multiplie la probabilité du premier tirage par celle du second **sachant** le premier.

  - Au premier tirage, il y a $3$ boules rouges sur $5$ : la probabilité est $\dfrac{3}{5}$.
  - Si la première est rouge, il reste $4$ boules, dont $2$ rouges : la probabilité est $\dfrac{2}{4}$.

  $$
  P = \frac{3}{5} \times \frac{2}{4} = \frac{6}{20} = \frac{3}{10}.
  $$

  > **8. Démarche.** L’indépendance donne $P(A \cap B) = P(A) \times P(B)$. Pour l’union, on utilise $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, qui évite de compter deux fois l’intersection.

  $$
  P(A \cap B) = 0{,}3 \times 0{,}5 = 0{,}15,
  $$

  $$
  P(A \cup B) = 0{,}3 + 0{,}5 - 0{,}15 = 0{,}65.
  $$

  > **9. Démarche.** Dans une suite arithmétique, on ajoute toujours la raison : $u_n = u_0 + nr$.

  $$
  u_{10} = 4 + 10 \times 3 = 34.
  $$

  > **10. Démarche.** Dans une suite géométrique, on multiplie toujours par la raison : $v_n = v_0 \times q^n$.

  $$
  v_4 = 2 \times 3^4 = 2 \times 81 = 162.
  $$

  **À retenir.** Image et antécédent, somme et produit des racines, arithmétique et géométrique, intersection et union : la plupart des erreurs de cette série viennent d’une confusion entre deux notions voisines. On prend une seconde pour nommer la notion avant de calculer.
---
