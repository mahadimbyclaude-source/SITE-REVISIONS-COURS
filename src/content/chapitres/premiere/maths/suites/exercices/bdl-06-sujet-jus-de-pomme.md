---
titre: Sujet complet, la petite entreprise de jus de pomme
type: bordel
difficulte: Difficile
duree_estimee: 55
chapitres_mobilises:
  - second-degre
  - derivation
  - suites
  - variables-aleatoires
ordre: 6

enonce: |
  Une petite entreprise produit et vend du jus de pomme. Elle produit chaque mois entre $0$ et $2\,000$ bouteilles. Pour une production de $x$ centaines de bouteilles, avec $x \in \interff{0}{20}$, le bénéfice mensuel, en centaines d’euros, est

  $$
  B(x) = -2x^2 + 40x - 128.
  $$

  **Partie A. Second degré**

  1. Montrer que, pour tout réel $x$, $B(x) = -2(x - 4)(x - 16)$. Pour quelles productions l’entreprise réalise-t-elle un bénéfice strictement positif ?
  2. Écrire $B(x)$ sous forme canonique. En déduire la production qui rend le bénéfice maximal, et ce bénéfice maximal en euros.

  **Partie B. Nombre dérivé**

  3. Le nombre dérivé en $10$.
     1. Soit $h$ un réel non nul. Montrer que le taux de variation de $B$ entre $10$ et $10 + h$ est égal à $-2h$.
     2. En déduire $B'(10)$, puis interpréter graphiquement ce résultat.
  4. La tangente en $4$.
     1. Calculer $B'(x)$.
     2. Déterminer une équation de la tangente à la courbe de $B$ au point d’abscisse $4$.
     3. À l’aide de cette tangente, donner une valeur approchée de $B(4,1)$, puis comparer avec la valeur exacte.

  **Partie C. Suites**

  En janvier, que l’on appelle le mois $0$, l’entreprise produit $400$ bouteilles. Chaque mois, elle produit $50$ bouteilles de plus que le mois précédent. On note $u_n$ la production du mois $n$, en centaines de bouteilles : ainsi $u_0 = 4$.

  5. Déterminer la nature de la suite $(u_n)$, puis exprimer $u_n$ en fonction de $n$. Au bout de combien de mois l’entreprise atteint-elle la production qui rend son bénéfice maximal ?
  6. Combien de bouteilles l’entreprise a-t-elle produites au total du mois $0$ au mois $12$ inclus ?
  7. Pour tout entier $n$ compris entre $0$ et $32$, on note $b_n = B(u_n)$ le bénéfice du mois $n$, en centaines d’euros.
     1. Pourquoi se limite-t-on à $n \leq 32$ ?
     2. Montrer que $b_n = -\dfrac{1}{2}n^2 + 12n$.
     3. Pendant quels mois le bénéfice est-il strictement positif ? Quel conseil donner à l’entreprise ?

  **Partie D. Variable aléatoire**

  Pour fidéliser ses clients, l’entreprise glisse sous chaque bouchon, au hasard, un bon d’achat : un bon de $10$ euros avec la probabilité $p^2$, un bon de $1$ euro avec la probabilité $p$, et rien sinon, où $p$ est un réel positif ou nul. On note $X$ la valeur du bon trouvé sous un bouchon, en euros.

  8. Les valeurs possibles de $p$.
     1. Justifier que l’on doit avoir $1 - p - p^2 \geq 0$. En déduire les valeurs possibles de $p$.
     2. Montrer que $E(X) = 10p^2 + p$.
  9. L’entreprise veut que les bons lui coûtent en moyenne $20$ centimes par bouteille. Quelle valeur de $p$ doit-elle choisir ?
  10. Dans cette question, $p = 0,1$. Donner la loi de $X$, puis calculer $V(X)$ et $\sigma(X)$ (arrondi au centième). Quel montant total de bons l’entreprise peut-elle prévoir pour $1\,000$ bouteilles ?

indices:
  - |
    Partie A : développe la forme factorisée, puis complète le carré. Partie B : le taux de variation est $\dfrac{B(10 + h) - B(10)}{h}$. Partie C : « $50$ bouteilles de plus chaque mois » donne une suite arithmétique de raison $0,5$ (en centaines). Partie D : une probabilité est positive, et la somme des probabilités vaut $1$.
  - |
    $B(x) = -2(x - 10)^2 + 72$ et $B(10) = 72$. $B'(x) = -4x + 40$. $u_n = 4 + 0,5n$ ; remplace $x$ par $4 + 0,5n$ dans $B(x)$. Partie D : les racines de $p^2 + p - 1$ sont $\dfrac{-1 \pm \sqrt{5}}{2}$, et la question 9 revient à $10p^2 + p - 0,2 = 0$.

correction: |
  **Partie A**

  > **1. Démarche.** Pour montrer une égalité, on développe le membre le plus compliqué. La forme factorisée donne ensuite directement le signe : on fait un tableau de signes.

  $$
  -2(x - 4)(x - 16) = -2\left(x^2 - 16x - 4x + 64\right) = -2x^2 + 40x - 128 = B(x).
  $$

  Le trinôme a pour racines $4$ et $16$, et $a = -2 < 0$ : il est strictement positif entre ses racines.

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & 0 & & 4 & & 16 & & 20 \\
  \hline
  B(x) & & - & 0 & + & 0 & - & \\
  \hline
  \end{array}
  $$

  L’entreprise réalise un bénéfice strictement positif pour $x \in \interoo{4}{16}$, c’est-à-dire pour une production comprise strictement entre $400$ et $1\,600$ bouteilles.

  > **2. Démarche.** L’abscisse du sommet est le milieu des racines, $\alpha = \dfrac{4 + 16}{2} = 10$ (ou $\alpha = -\dfrac{b}{2a}$), et $\beta = B(\alpha)$.

  $B(10) = -200 + 400 - 128 = 72$, donc $B(x) = -2(x - 10)^2 + 72$.

  Comme $-2(x - 10)^2 \leq 0$, on a $B(x) \leq 72$, avec égalité pour $x = 10$. Le bénéfice est maximal pour $1\,000$ bouteilles et vaut $72$ centaines d’euros, soit $7\,200$ euros.

  **Partie B**

  > **3.a. Démarche.** On développe $B(10 + h)$, on retranche $B(10) = 72$, puis on divise par $h$.

  $$
  B(10 + h) = -2\left(100 + 20h + h^2\right) + 400 + 40h - 128 = 72 - 2h^2.
  $$

  Donc, pour $h \neq 0$ : $\dfrac{B(10 + h) - B(10)}{h} = \dfrac{-2h^2}{h} = -2h$.

  > **3.b. Démarche.** Le nombre dérivé est la limite du taux de variation quand $h$ tend vers $0$ ; c’est aussi le coefficient directeur de la tangente.

  Quand $h$ tend vers $0$, $-2h$ tend vers $0$ : $B'(10) = 0$. La tangente à la courbe au point d’abscisse $10$ est **horizontale**, d’équation $y = 72$ : c’est la tangente au sommet de la parabole, là où le bénéfice est maximal.

  > **4.a. Démarche.** On dérive terme à terme.

  $B'(x) = -4x + 40$. On retrouve $B'(10) = 0$.

  > **4.b. Démarche.** On applique $y = B'(a)(x - a) + B(a)$ avec $a = 4$.

  $B(4) = 0$ (c’est une racine) et $B'(4) = -16 + 40 = 24$, donc la tangente a pour équation $y = 24(x - 4)$, soit $y = 24x - 96$.

  > **4.c. Démarche.** Près du point de contact, la courbe est très proche de sa tangente : on remplace $B(4,1)$ par l’ordonnée du point de la tangente d’abscisse $4,1$.

  $24 \times 4,1 - 96 = 98,4 - 96 = 2,4$, donc $B(4,1) \approx 2,4$.

  Valeur exacte : $B(4,1) = -2 \times 16,81 + 164 - 128 = -33,62 + 36 = 2,38$. L’écart n’est que de $0,02$ centaine d’euros, soit $2$ euros.

  **Partie C**

  > **5. Démarche.** « $50$ bouteilles de plus chaque mois » signifie qu’on **ajoute** toujours la même quantité, $0,5$ centaine : la suite est arithmétique. On utilise la formule explicite, puis on résout $u_n = 10$.

  Pour tout $n$, $u_{n+1} = u_n + 0,5$ : la suite $(u_n)$ est arithmétique de raison $0,5$ et de premier terme $u_0 = 4$. Donc $u_n = 4 + 0,5n$.

  $u_n = 10 \iff 0,5n = 6 \iff n = 12$. La production optimale de $1\,000$ bouteilles est atteinte au mois $12$, c’est-à-dire en janvier de l’année suivante, au bout de $12$ mois.

  > **6. Démarche.** C’est une somme de termes consécutifs d’une suite arithmétique : (nombre de termes) $\times \dfrac{\text{premier} + \text{dernier}}{2}$. Du mois $0$ au mois $12$, il y a $13$ termes.

  $$
  u_0 + u_1 + \cdots + u_{12} = 13 \times \frac{u_0 + u_{12}}{2} = 13 \times \frac{4 + 10}{2} = 91.
  $$

  L’entreprise a produit $91$ centaines de bouteilles, soit $9\,100$ bouteilles.

  > **7.a. Démarche.** La fonction $B$ n’est définie que pour une production comprise entre $0$ et $20$ centaines : il faut $u_n \leq 20$.

  $u_n \leq 20 \iff 4 + 0,5n \leq 20 \iff n \leq 32$. Au-delà du mois $32$, la production dépasserait $2\,000$ bouteilles, et le modèle ne s’applique plus.

  > **7.b. Démarche.** On remplace $x$ par $u_n = 4 + 0,5n$ dans $B(x)$, puis on développe et on réduit.

  $(4 + 0,5n)^2 = 16 + 4n + 0,25n^2$, donc

  $$
  b_n = -2\left(16 + 4n + 0,25n^2\right) + 40(4 + 0,5n) - 128 = -32 - 8n - 0,5n^2 + 160 + 20n - 128 = -0,5n^2 + 12n.
  $$

  C’est bien $b_n = -\dfrac{1}{2}n^2 + 12n$.

  > **7.c. Démarche.** On factorise $b_n$ pour trouver ses racines, puis on applique la règle du signe d’un trinôme, en se limitant aux entiers de $0$ à $32$.

  $b_n = -\dfrac{1}{2}n(n - 24)$ : les racines sont $0$ et $24$, et $a = -\dfrac{1}{2} < 0$, donc $b_n > 0 \iff 0 < n < 24$.

  Le bénéfice est strictement positif du mois $1$ au mois $23$. Il est maximal au mois $12$ (au milieu des racines), avec $b_{12} = -72 + 144 = 72$, ce qui correspond bien à la production optimale de la partie A.

  *Conseil :* augmenter la production au-delà de $1\,000$ bouteilles fait baisser le bénéfice. L’entreprise devrait cesser d’augmenter sa production au mois $12$ et la stabiliser autour de $1\,000$ bouteilles par mois.

  **Partie D**

  > **8.a. Démarche.** La probabilité de ne rien trouver est $1 - p - p^2$, car la somme des trois probabilités vaut $1$. Une probabilité est positive : on résout donc une inéquation du second degré, en se rappelant que $p \geq 0$.

  $P(X = 0) = 1 - p - p^2$ doit être positive ou nulle : $1 - p - p^2 \geq 0 \iff p^2 + p - 1 \leq 0$.

  $\Delta = 1 + 4 = 5$ : les racines de $p^2 + p - 1$ sont $\dfrac{-1 - \sqrt{5}}{2} \approx -1,62$ et $\dfrac{-1 + \sqrt{5}}{2} \approx 0,62$. Le trinôme ($a = 1 > 0$) est négatif ou nul entre ses racines. Avec $p \geq 0$, les valeurs possibles sont

  $$
  p \in \interff{0}{\frac{-1 + \sqrt{5}}{2}}.
  $$

  (On vérifie que $p \leq 1$ et $p^2 \leq 1$ dans cet intervalle : ce sont bien des probabilités.)

  > **8.b. Démarche.** On applique la définition de l’espérance ; la valeur $0$ ne contribue pas.

  $E(X) = 10 \times p^2 + 1 \times p + 0 \times \left(1 - p - p^2\right) = 10p^2 + p$.

  > **9. Démarche.** Le coût moyen d’un bon pour l’entreprise est $E(X)$, en euros : $20$ centimes font $0,2$ euro. On résout une équation du second degré, puis on garde la solution qui appartient à l’intervalle de la question 8.a.

  $10p^2 + p = 0,2 \iff 10p^2 + p - 0,2 = 0$. $\Delta = 1 + 8 = 9$, donc

  $$
  p_1 = \frac{-1 - 3}{20} = -0,2
  \qquad\text{et}\qquad
  p_2 = \frac{-1 + 3}{20} = 0,1.
  $$

  Seule $p = 0,1$ convient, et elle est bien dans l’intervalle trouvé ($0,1 \leq 0,62$).

  > **10. Démarche.** On écrit la loi avec $p = 0,1$, on vérifie l’espérance, puis on applique König-Huygens. Pour le montant total, on multiplie l’espérance par le nombre de bouteilles : c’est l’interprétation de l’espérance comme moyenne sur un grand nombre de tirages.

  Avec $p = 0,1$ : $P(X = 10) = 0,01$, $P(X = 1) = 0,1$ et $P(X = 0) = 1 - 0,1 - 0,01 = 0,89$.

  | $x$ | $0$ | $1$ | $10$ |
  | --- | --- | --- | --- |
  | $P(X = x)$ | $0,89$ | $0,1$ | $0,01$ |

  $E(X) = 0,1 + 0,1 = 0,2$, comme voulu, et $E\left(X^2\right) = 1 \times 0,1 + 100 \times 0,01 = 1,1$.

  $$
  V(X) = 1,1 - (0,2)^2 = 1,06
  \qquad\text{et}\qquad
  \sigma(X) = \sqrt{1,06} \approx 1,03 \text{ euro}.
  $$

  Pour $1\,000$ bouteilles, l’entreprise peut prévoir environ $1\,000 \times 0,2 = 200$ euros de bons d’achat.

  **À retenir.** Un sujet de contrôle mélange les chapitres autour d’un même contexte : repère à chaque question l’outil attendu. **Signe ou maximum** : forme factorisée, forme canonique, tableau de signes. **Nombre dérivé** : limite du taux de variation, coefficient directeur de la tangente (horizontale au sommet). **Évolution mois par mois** : suite arithmétique si l’on ajoute, géométrique si l’on multiplie. **Hasard** : loi, espérance, variance. Et on vérifie toujours la cohérence entre les parties, comme ici le maximum $72$ retrouvé en partie C.
---
