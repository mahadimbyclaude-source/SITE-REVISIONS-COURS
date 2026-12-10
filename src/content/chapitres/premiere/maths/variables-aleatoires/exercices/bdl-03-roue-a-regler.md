---
titre: Une roue dont on règle la probabilité de gagner
type: bordel
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - variables-aleatoires
  - second-degre
  - derivation
ordre: 3

enonce: |
  Sur un stand, un joueur paie $3$ euros puis fait tourner deux fois une roue. Une proportion $p$ de la roue est dorée, avec $0 < p < 1$ : l’organisateur peut régler $p$ en changeant la roue.

  - Si aucun des deux lancers ne s’arrête sur le doré, le joueur ne reçoit rien.
  - Si un seul des deux lancers s’arrête sur le doré, il reçoit $7$ euros.
  - Si les deux lancers s’arrêtent sur le doré, il reçoit $19$ euros.

  On note $G$ le gain algébrique du joueur (somme reçue moins mise), en euros. On admet que la loi de $G$ est :

  | $g$ | $-3$ | $4$ | $16$ |
  | --- | --- | --- | --- |
  | $P(G = g)$ | $(1 - p)^2$ | $2p(1 - p)$ | $p^2$ |

  **Partie A. Un cas particulier**

  1. Dans cette question, $p = \dfrac{1}{2}$. Donner la loi de $G$ et calculer $E(G)$.

  **Partie B. Régler la roue**

  2. Vérifier que, pour tout $p$, la somme des probabilités de la loi de $G$ vaut bien $1$.
  3. Montrer que $E(G) = 5p^2 + 14p - 3$. On note $f$ la fonction définie sur $\interoo{0}{1}$ par $f(p) = 5p^2 + 14p - 3$.
  4. Pour quelle valeur de $p$ le jeu est-il équitable ?
  5. Dresser le tableau de signes de $f(p)$ sur $\interoo{0}{1}$. L’organisateur veut que le jeu lui rapporte de l’argent en moyenne : quelles valeurs de $p$ peut-il choisir ?

  **Partie C. Sensibilité au réglage**

  6. Le nombre dérivé en $0,2$.
     1. Soit $h$ un réel non nul. Montrer que $\dfrac{f(0,2 + h) - f(0,2)}{h} = 16 + 5h$. En déduire $f'(0,2)$.
     2. Retrouver ce résultat en calculant $f'(p)$ avec les formules de dérivation.
     3. Donner une équation de la tangente à la courbe de $f$ au point d’abscisse $0,2$. En déduire une valeur approchée de $E(G)$ pour $p = 0,21$, puis comparer avec la valeur exacte.
  7. Dans cette question, $p = 0,2$. Calculer $V(G)$ et $\sigma(G)$ (arrondi au centième). Le jeu est équitable : est-il pour autant sans risque pour le joueur ?

indices:
  - |
    $E(G)$ est la somme des produits « valeur $\times$ probabilité ». Le jeu est équitable si $E(G) = 0$, et rapporte de l’argent à l’organisateur si $E(G) < 0$. Le signe d’un trinôme se lit grâce à ses racines et au signe de $a$.
  - |
    Question 2 : reconnais l’identité remarquable $\big((1 - p) + p\big)^2$. Le discriminant de $5p^2 + 14p - 3$ vaut $256 = 16^2$. Question 6 : $f(0,2) = 0$ et $f(0,2 + h) = 16h + 5h^2$. Question 7 : $V(G) = E\left(G^2\right) - E(G)^2$.

correction: |
  **Partie A**

  > **1. Démarche.** On remplace $p$ par $\dfrac{1}{2}$ dans le tableau, puis on applique la définition de l’espérance.

  Avec $p = \dfrac{1}{2}$ : $(1 - p)^2 = \dfrac{1}{4}$, $2p(1 - p) = \dfrac{1}{2}$ et $p^2 = \dfrac{1}{4}$.

  | $g$ | $-3$ | $4$ | $16$ |
  | --- | --- | --- | --- |
  | $P(G = g)$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $\dfrac{1}{4}$ |

  $$
  E(G) = \frac{1}{4} \times (-3) + \frac{1}{2} \times 4 + \frac{1}{4} \times 16 = -\frac{3}{4} + 2 + 4 = \frac{21}{4} = 5,25.
  $$

  Avec cette roue, le joueur gagne en moyenne $5,25$ euros par partie : l’organisateur perd de l’argent.

  **Partie B**

  > **2. Démarche.** On peut développer, mais il est plus rapide de reconnaître l’identité remarquable $A^2 + 2AB + B^2 = (A + B)^2$ avec $A = 1 - p$ et $B = p$.

  $$
  (1 - p)^2 + 2p(1 - p) + p^2 = \big((1 - p) + p\big)^2 = 1^2 = 1.
  $$

  > **3. Démarche.** On écrit la définition de l’espérance, puis on développe et on réduit.

  $$
  E(G) = -3(1 - p)^2 + 4 \times 2p(1 - p) + 16p^2 = -3\left(1 - 2p + p^2\right) + 8p - 8p^2 + 16p^2.
  $$

  $$
  E(G) = -3 + 6p - 3p^2 + 8p + 8p^2 = 5p^2 + 14p - 3.
  $$

  *Vérification :* pour $p = \dfrac{1}{2}$, $5 \times \dfrac{1}{4} + 7 - 3 = \dfrac{21}{4}$, comme à la question 1.

  > **4. Démarche.** Le jeu est équitable quand $E(G) = 0$ : on résout l’équation du second degré $f(p) = 0$, puis on ne garde que les solutions de $\interoo{0}{1}$.

  $\Delta = 14^2 - 4 \times 5 \times (-3) = 196 + 60 = 256$, et $\sqrt{256} = 16$ :

  $$
  p_1 = \frac{-14 - 16}{10} = -3
  \qquad\text{et}\qquad
  p_2 = \frac{-14 + 16}{10} = \frac{2}{10} = 0,2.
  $$

  Seule $p_2$ est dans $\interoo{0}{1}$ : le jeu est équitable pour $p = 0,2$, c’est-à-dire quand un cinquième de la roue est doré.

  > **5. Démarche.** Le trinôme est du signe de $a = 5 > 0$ à l’extérieur de ses racines $-3$ et $0,2$. Sur $\interoo{0}{1}$, seule la racine $0,2$ intervient. L’organisateur gagne de l’argent en moyenne quand le gain moyen du **joueur** est négatif.

  $f(p) = 5(p + 3)(p - 0,2)$, et sur $\interoo{0}{1}$ :

  $$
  \begin{array}{|c|ccccc|}
  \hline
  p & 0 & & 0,2 & & 1 \\
  \hline
  f(p) & & - & 0 & + & \\
  \hline
  \end{array}
  $$

  $E(G) < 0 \iff p \in \interoo{0}{0,2}$. L’organisateur doit choisir une roue dont moins d’un cinquième est doré.

  **Partie C**

  > **6.a. Démarche.** On calcule $f(0,2)$ (qui vaut $0$ d’après la question 4), puis $f(0,2 + h)$ en développant, et on simplifie par $h$.

  $(0,2 + h)^2 = 0,04 + 0,4h + h^2$, donc

  $$
  f(0,2 + h) = 5\left(0,04 + 0,4h + h^2\right) + 14(0,2 + h) - 3 = 0,2 + 2h + 5h^2 + 2,8 + 14h - 3 = 16h + 5h^2.
  $$

  Comme $f(0,2) = 0$, pour $h \neq 0$ :

  $$
  \frac{f(0,2 + h) - f(0,2)}{h} = \frac{h(16 + 5h)}{h} = 16 + 5h.
  $$

  Quand $h$ tend vers $0$, $16 + 5h$ tend vers $16$ : $f$ est dérivable en $0,2$ et $f'(0,2) = 16$.

  > **6.b. Démarche.** On dérive terme à terme, puis on remplace $p$ par $0,2$.

  $f'(p) = 10p + 14$, donc $f'(0,2) = 2 + 14 = 16$. Les deux méthodes concordent.

  > **6.c. Démarche.** On écrit la tangente avec $y = f'(a)(p - a) + f(a)$. Près du point de contact, la courbe et sa tangente sont très proches : on peut remplacer $f(p)$ par l’ordonnée du point de la tangente.

  $y = 16(p - 0,2) + 0$, soit $y = 16p - 3,2$.

  Pour $p = 0,21$ : $16 \times 0,21 - 3,2 = 3,36 - 3,2 = 0,16$. Donc $E(G) \approx 0,16$ euro.

  Valeur exacte : $f(0,21) = 5 \times 0,0441 + 2,94 - 3 = 0,2205 - 0,06 = 0,1605$. L’approximation est excellente.

  *Interprétation :* autour de $p = 0,2$, augmenter $p$ d’un centième augmente le gain moyen du joueur d’environ $16$ centimes. Le jeu est très sensible au réglage.

  > **7. Démarche.** On écrit la loi de $G$ pour $p = 0,2$, puis on utilise la formule de König-Huygens $V(G) = E\left(G^2\right) - E(G)^2$, avec $E(G) = 0$ ici.

  Avec $p = 0,2$ : $(1 - p)^2 = 0,64$, $2p(1 - p) = 0,32$ et $p^2 = 0,04$.

  *Vérification :* $E(G) = -3 \times 0,64 + 4 \times 0,32 + 16 \times 0,04 = -1,92 + 1,28 + 0,64 = 0$.

  $$
  E\left(G^2\right) = 9 \times 0,64 + 16 \times 0,32 + 256 \times 0,04 = 5,76 + 5,12 + 10,24 = 21,12.
  $$

  Donc $V(G) = 21,12 - 0^2 = 21,12$ et $\sigma(G) = \sqrt{21,12} \approx 4,60$ euros.

  Le jeu est équitable : en moyenne, le joueur ne gagne ni ne perd rien. Mais l’écart-type, d’environ $4,60$ euros, est grand par rapport à la mise de $3$ euros : sur une partie, le gain s’écarte beaucoup de $0$ (le joueur perd $3$ euros dans $64\,\%$ des cas). Le jeu reste risqué.

  **À retenir.** Quand une loi dépend d’un paramètre $p$, l’espérance devient une **fonction de $p$**, ici un trinôme : « jeu équitable » revient à résoudre $E(G) = 0$, et « jeu favorable ou défavorable » revient à étudier le **signe** de ce trinôme. Le nombre dérivé mesure la **sensibilité** de $E(G)$ au réglage, et la tangente donne une approximation des valeurs proches. Enfin, l’espérance ne dit rien du risque : c’est le rôle de l’écart-type.
---
