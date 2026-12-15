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

  $x$ pièces de $2$ euros et $y$ billets de $5$ euros font $2x + 5y$ euros. Le problème s’écrit $(E) : 2x + 5y = 37$, avec $x$ et $y$ entiers naturels.

  > **2. Démarche.** On vérifie la condition d’existence, puis on cherche une solution « à la main ».

  $\operatorname{PGCD}(2\,;\,5) = 1$ divise $37$ : $(E)$ a des solutions entières. Par exemple $(1\,;\,7)$ : $2 + 35 = 37$.

  > **3. Démarche.** Soustraction, Gauss, vérification.

  Si $2x + 5y = 37$, alors $2(x - 1) = -5(y - 7)$. $5$ divise $2(x - 1)$ et $\operatorname{PGCD}(5\,;\,2) = 1$, donc $5 \mid x - 1$ : $x = 1 + 5k$, $k \in \Z$. Alors $10k = -5(y - 7)$, soit $y = 7 - 2k$.

  Réciproquement, $2(1 + 5k) + 5(7 - 2k) = 2 + 10k + 35 - 10k = 37$. Les solutions dans $\Z^2$ sont les $(1 + 5k\,;\,7 - 2k)$, $k \in \Z$.

  > **4. Démarche.** On impose $x \geq 0$ et $y \geq 0$, puis on compare les totaux.

  $x \geq 0 \iff k \geq -\dfrac{1}{5} \iff k \geq 0$. $y \geq 0 \iff k \leq \dfrac{7}{2} \iff k \leq 3$. Donc $k \in \{0, 1, 2, 3\}$ :

  | $k$ | $0$ | $1$ | $2$ | $3$ |
  | --- | --- | --- | --- | --- |
  | pièces $x$ | $1$ | $6$ | $11$ | $16$ |
  | billets $y$ | $7$ | $5$ | $3$ | $1$ |
  | total $x + y$ | $8$ | $11$ | $14$ | $17$ |

  Il y a quatre façons de rendre $37$ euros. Celle qui utilise le moins de pièces et billets est $1$ pièce et $7$ billets ($8$ en tout).

  > **5. Démarche.** On cherche $2x + 5y = 3$ avec $x, y \geq 0$, puis on teste les montants demandés.

  Si $y \geq 1$, alors $2x + 5y \geq 5 > 3$ ; si $y = 0$, il faut $2x = 3$, impossible. On ne peut pas rendre $3$ euros. De même, $1$ euro est impossible (il faudrait $y = 0$ et $2x = 1$).

  Pour les autres montants : $2 = 2$, $4 = 2 + 2$, $5 = 5$, $6 = 2 + 2 + 2$, $7 = 2 + 5$, $8 = 2 \times 4$. Les seuls montants entiers impossibles sont $1$ et $3$ euros.

  Conclusion : il y a quatre façons de rendre $37$ euros, $(x\,;\,y) \in \{(1\,;\,7), (6\,;\,5), (11\,;\,3), (16\,;\,1)\}$, la plus économe étant $1$ pièce et $7$ billets ; seuls $1$ et $3$ euros ne peuvent pas être rendus.

  **À retenir.** Dans un problème concret, on résout d’abord l’équation dans $\Z^2$, puis on traduit les contraintes (positivité, bornes) en un encadrement de l’entier $k$, ce qui donne un nombre fini de solutions.
---
