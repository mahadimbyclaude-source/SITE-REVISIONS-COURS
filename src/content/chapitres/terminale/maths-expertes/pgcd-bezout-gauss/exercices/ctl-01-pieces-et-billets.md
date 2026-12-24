---
titre: Payer avec des pièces de 2 euros et des billets de 5 euros
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - pgcd-bezout-gauss
ordre: 1

enonce: |
  Un distributeur ne rend la monnaie qu’avec des pièces de $2$ euros et des billets de $5$ euros. On cherche toutes les façons de rendre exactement $37$ euros.

  1. Traduire le problème par une équation $(E)$ d’inconnues entières $x$ (nombre de pièces) et $y$ (nombre de billets).
  2. Justifier que $(E)$ a des solutions dans $\Z^2$, puis trouver une solution particulière.
  3. Résoudre $(E)$ dans $\Z^2$.
  4. En déduire toutes les façons de rendre $37$ euros. Laquelle utilise le moins de pièces et de billets au total ?
  5. Peut-on rendre $3$ euros ? Quels sont les montants entiers, en euros, qu’on ne peut pas rendre ? On admettra qu’à partir de $4$ euros, tout montant entier peut être rendu, et on justifiera seulement les montants $4$, $5$, $6$, $7$, $8$.

indices:
  - |
    $(E) : 2x + 5y = 37$ avec $x \geq 0$ et $y \geq 0$. $\operatorname{PGCD}(2\,;\,5) = 1$ et $(1\,;\,7)$ est une solution évidente.
  - |
    Solution générale : soustrais, puis applique le théorème de Gauss. Pour la question 4, traduis $x \geq 0$ et $y \geq 0$ en conditions sur $k$.
  - |
    Pour la question 5, avec seulement des pièces de $2$ et des billets de $5$, on ne peut faire ni $1$ ni $3$ euros.

correction: |
  > **1. Démarche.** On écrit le montant total.

  $x$ pièces de $2$ euros font $2x$ euros, et $y$ billets de $5$ euros font $5y$ euros. Le total doit être $37$ euros.

  **Conclusion.** Le problème s’écrit $(E) : 2x + 5y = 37$, avec $x$ et $y$ entiers naturels.

  > **2. Démarche.** On vérifie la condition d’existence, puis on cherche une solution « à la main ».

  **Étape 1 : existence.** $\operatorname{PGCD}(2\,;\,5) = 1$, et $1$ divise $37$ : $(E)$ a des solutions dans $\Z^2$.

  **Étape 2 : solution particulière.** On essaie $x = 1$ : $5y = 35$, donc $y = 7$.

  **Conclusion.** $(1\,;\,7)$ est une solution, car $2 \times 1 + 5 \times 7 = 37$.

  > **3. Démarche.** Soustraction, Gauss, vérification.

  **Étape 1 : soustraction.** Si $(x\,;\,y)$ est solution :

  $$
  \begin{cases} 2x + 5y = 37 \\ 2 \times 1 + 5 \times 7 = 37 \end{cases}
  $$

  On soustrait : $2(x - 1) = -5(y - 7)$.

  **Étape 2 : théorème de Gauss.** $5$ divise $2(x - 1)$ et $\operatorname{PGCD}(5\,;\,2) = 1$, donc $5 \mid x - 1$ : $x = 1 + 5k$, avec $k \in \Z$.

  **Étape 3 : valeur de $y$.** $2 \times 5k = -5(y - 7)$, donc $y - 7 = -2k$ et $y = 7 - 2k$.

  **Étape 4 : réciproque.** $2(1 + 5k) + 5(7 - 2k) = 2 + 10k + 35 - 10k = 37$.

  **Conclusion.** Les solutions dans $\Z^2$ sont les couples $(1 + 5k\,;\,7 - 2k)$, avec $k \in \Z$.

  > **4. Démarche.** On impose $x \geq 0$ et $y \geq 0$, puis on compare les totaux.

  **Étape 1 : contraintes.** Un nombre de pièces ou de billets est positif ou nul :

  $$
  \begin{aligned}
  & 1 + 5k \geq 0 \\
  \iff\ & k \geq -\frac{1}{5} \iff k \geq 0 \\
  7 - 2k \geq 0 &\iff k \leq \frac{7}{2} \iff k \leq 3
  \end{aligned}
  $$

  Donc $k = 0$, $1$, $2$ ou $3$.

  **Étape 2 : solutions.**

  | $k$ | $0$ | $1$ | $2$ | $3$ |
  | --- | --- | --- | --- | --- |
  | pièces $x$ | $1$ | $6$ | $11$ | $16$ |
  | billets $y$ | $7$ | $5$ | $3$ | $1$ |
  | total $x + y$ | $8$ | $11$ | $14$ | $17$ |

  **Conclusion.** Il y a quatre façons de rendre $37$ euros. La plus économe utilise $1$ pièce et $7$ billets, soit $8$ en tout.

  > **5. Démarche.** On cherche $2x + 5y = 3$ avec $x, y \geq 0$, puis on teste les montants demandés.

  **Étape 1 : rendre $3$ euros.** Si $y \geq 1$, le montant est au moins $5$ euros : c’est trop. Si $y = 0$, il faut $2x = 3$, ce qui est impossible avec $x$ entier. On ne peut pas rendre $3$ euros. De même, $1$ euro est impossible.

  **Étape 2 : autres montants.**

  | Montant | $2$ | $4$ | $5$ | $6$ | $7$ | $8$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | Pièces de $2$ | $1$ | $2$ | $0$ | $3$ | $1$ | $4$ |
  | Billets de $5$ | $0$ | $0$ | $1$ | $0$ | $1$ | $0$ |

  **Conclusion.** D’après le résultat admis, tout montant à partir de $4$ euros peut être rendu. Les seuls montants entiers impossibles sont $1$ euro et $3$ euros.

  **À retenir.** Dans un problème concret, on résout d’abord l’équation dans $\Z^2$, puis on traduit les contraintes (positivité, bornes) en un encadrement de l’entier $k$, ce qui donne un nombre fini de solutions.
---
