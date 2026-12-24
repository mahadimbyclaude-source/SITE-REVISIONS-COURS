---
titre: Le plus grand rectangle sous une courbe
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - variations-courbes
  - derivation
  - second-degre
ordre: 3
enonce: |
  Dans un repère orthonormé, on considère la courbe $\mathcal{C}$ de la fonction $x \mapsto \sqrt{4 - x}$ sur $\interff{0}{4}$. Pour tout $x \in \interff{0}{4}$, on construit le rectangle $OPMQ$ avec $P(x \,;\, 0)$, $M\left(x \,;\, \sqrt{4 - x}\right)$ sur la courbe et $Q\left(0 \,;\, \sqrt{4 - x}\right)$. Son aire est

  $$
  f(x) = x\sqrt{4 - x}.
  $$

  1. Justifier que $f$ est dérivable sur $\interfo{0}{4}$ et montrer que, pour tout $x \in \interfo{0}{4}$ :
     $$
     f'(x) = \frac{8 - 3x}{2\sqrt{4 - x}}.
     $$
  2. Dresser le tableau de variations de $f$ sur $\interff{0}{4}$. Quelles sont les dimensions du rectangle d’aire maximale, et quelle est cette aire ?
  3. La fonction $f$ est-elle dérivable en $4$ ?
     1. Soit $h$ un réel tel que $-4 \leq h < 0$. Montrer que $\dfrac{f(4 + h) - f(4)}{h} = -\dfrac{4 + h}{\sqrt{-h}}$.
     2. Que devient ce quotient quand $h$ se rapproche de $0$ ? Conclure, et interpréter graphiquement.
  4. Déterminer, selon les valeurs du réel $k$, le nombre de solutions dans $\interff{0}{4}$ de l’équation $f(x) = k$.
  5. On s’intéresse aux rectangles d’aire $3$.
     1. Montrer que, pour $x \in \interff{0}{4}$, $f(x) = 3$ si et seulement si $x^3 - 4x^2 + 9 = 0$.
     2. Vérifier que $3$ est solution, puis résoudre l’équation. Le résultat est-il cohérent avec la question 4 ?
  6. Généralisation. Soit $a > 0$. On remplace la courbe par celle de $x \mapsto \sqrt{a - x}$ sur $\interff{0}{a}$. Montrer que le rectangle d’aire maximale a toujours une largeur égale aux deux tiers de $a$.
indices:
  - |
    Piste générale : $f$ est le produit de $u(x) = x$ et de $v(x) = \sqrt{4 - x}$, de la forme $g(ax + b)$ avec $a = -1$ et $b = 4$. Après avoir dérivé, réduis au même dénominateur $2\sqrt{4 - x}$ en utilisant $\sqrt{4 - x} \times \sqrt{4 - x} = 4 - x$.
  - |
    Plus précis : pour 3.a, avec $h < 0$, on a $h = -\left(\sqrt{-h}\right)^2$. Pour 5.a, les deux membres de $x\sqrt{4 - x} = 3$ sont positifs : on peut élever au carré sans perdre l’équivalence. Pour 5.b, factorise par $(x - 3)$.
correction: |
  > **1. Démarche.** On dérive un produit ; pour $\sqrt{4 - x}$, on applique la formule de la dérivée de $x \mapsto g(ax + b)$ avec $a = -1$. Puis on réduit au même dénominateur.

  La fonction racine carrée est dérivable sur $\interoo{0}{+\infty}$, et $4 - x > 0$ pour $x < 4$ : $x \mapsto \sqrt{4 - x}$ est dérivable sur $\interfo{0}{4}$, de dérivée $x \mapsto -\dfrac{1}{2\sqrt{4 - x}}$. Donc

  $$
  \begin{aligned}
  f'(x) &= 1 \times \sqrt{4 - x} + x \times \left(-\frac{1}{2\sqrt{4 - x}}\right) \\
  &= \frac{2(4 - x) - x}{2\sqrt{4 - x}} \\
  &= \frac{8 - 3x}{2\sqrt{4 - x}}.
  \end{aligned}
  $$

  > **2. Démarche.** Le dénominateur est positif : le signe de $f'(x)$ est celui de $8 - 3x$. On calcule la valeur du maximum.

  **Étape 1 : variations de $f$.** $f'(x) > 0$ pour $x < \dfrac{8}{3}$ et $f'(x) < 0$ pour $\dfrac{8}{3} < x < 4$ : $f$ est croissante sur $\interff{0}{\frac{8}{3}}$ et décroissante sur $\interff{\frac{8}{3}}{4}$, avec $f(0) = f(4) = 0$ et

  $$
  \begin{aligned}
  f\left(\frac{8}{3}\right) &= \frac{8}{3}\sqrt{\frac{4}{3}} \\
  &= \frac{8}{3} \times \frac{2}{\sqrt{3}} \\
  &= \frac{16}{3\sqrt{3}} \\
  &= \frac{16\sqrt{3}}{9} \approx 3{,}08.
  \end{aligned}
  $$

  **Conclusion.** Le rectangle d’aire maximale a pour largeur $\dfrac{8}{3}$ et pour hauteur $\sqrt{\dfrac{4}{3}} = \dfrac{2\sqrt{3}}{3}$ ; son aire vaut $\dfrac{16\sqrt{3}}{9}$.

  > **3.a. Démarche.** On calcule le taux de variation entre $4$ et $4 + h$, en écrivant $h = -\left(\sqrt{-h}\right)^2$ pour simplifier.

  $f(4) = 0$ et $f(4 + h) = (4 + h)\sqrt{-h}$. Comme $h = -\left(\sqrt{-h}\right)^2$ :

  $$
  \begin{aligned}
  \frac{f(4 + h) - f(4)}{h} &= \frac{(4 + h)\sqrt{-h}}{-\left(\sqrt{-h}\right)^2} \\
  &= -\frac{4 + h}{\sqrt{-h}}.
  \end{aligned}
  $$

  > **3.b. Démarche.** Quand $h$ se rapproche de $0$, le numérateur se rapproche de $4$ et le dénominateur de $0$ (en restant positif).

  Quand $h$ se rapproche de $0$, $\sqrt{-h}$ devient aussi petit qu’on veut, donc le quotient prend des valeurs négatives aussi grandes en valeur absolue qu’on veut : il n’a pas de limite finie. La fonction $f$ **n’est pas dérivable en $4$**.

  Graphiquement, la courbe de $f$ arrive au point $(4 \,;\, 0)$ avec une **tangente verticale**, comme la courbe de la racine carrée en $0$.

  > **4. Démarche.** On lit le tableau de variations intervalle par intervalle, en comparant $k$ à $0$ et au maximum $\dfrac{16\sqrt{3}}{9}$.

  - Si $k < 0$ ou $k > \dfrac{16\sqrt{3}}{9}$ : aucune solution.
  - Si $k = 0$ : deux solutions, $0$ et $4$.
  - Si $0 < k < \dfrac{16\sqrt{3}}{9}$ : une solution dans $\interoo{0}{\frac{8}{3}}$ et une dans $\interoo{\frac{8}{3}}{4}$, soit deux solutions.
  - Si $k = \dfrac{16\sqrt{3}}{9}$ : une seule solution, $\dfrac{8}{3}$.

  > **5.a. Démarche.** Sur $\interff{0}{4}$, les deux membres sont positifs : l’équation est équivalente à l’égalité de leurs carrés.

  Pour $x \in \interff{0}{4}$, $x\sqrt{4 - x} \geq 0$ et $3 > 0$, donc

  $$
  \begin{aligned}
  & x\sqrt{4 - x} = 3 \\
  \iff\ & x^2(4 - x) = 9 \\
  \iff\ & -x^3 + 4x^2 - 9 = 0 \\
  \iff\ & x^3 - 4x^2 + 9 = 0.
  \end{aligned}
  $$

  > **5.b. Démarche.** On factorise par $(x - 3)$, on résout le trinôme restant, et on ne garde que les solutions de $\interff{0}{4}$.

  **Étape 1 : une solution évidente.** Pour $x = 3$ : $27 - 36 + 9 = 0$, donc $3$ est solution et on peut factoriser par $(x - 3)$.

  **Étape 2 : factorisation.** On cherche $a$, $b$, $c$ tels que, pour tout $x$,

  $$
  \begin{aligned}
  x^3 - 4x^2 + 9 &= (x - 3)(ax^2 + bx + c) \\
  &= ax^3 + (b - 3a)x^2 + (c - 3b)x - 3c.
  \end{aligned}
  $$

  On identifie les coefficients avec ceux de $x^3 - 4x^2 + 0x + 9$ :

  $$
  \begin{cases} a = 1 \\ b - 3a = -4 \\ c - 3b = 0 \\ -3c = 9 \end{cases}
  \iff
  \begin{cases} a = 1 \\ b = -1 \\ c = -3 \\ c = -3 \end{cases}
  $$

  Les équations sont compatibles, donc $x^3 - 4x^2 + 9 = (x - 3)(x^2 - x - 3)$.

  **Étape 3 : le trinôme $x^2 - x - 3$.** Son discriminant est $1 + 12 = 13$, donc ses racines sont

  $$
  \frac{1 - \sqrt{13}}{2} \approx -1{,}30
  $$

  et

  $$
  \frac{1 + \sqrt{13}}{2} \approx 2{,}30.
  $$

  La première est négative : on la rejette. La seconde est dans $\interff{0}{4}$.

  **Conclusion.** Les solutions sont $\dfrac{1 + \sqrt{13}}{2}$ et $3$. C’est cohérent avec la question 4 : $0 < 3 < \dfrac{16\sqrt{3}}{9}$, donc il y a deux solutions, l’une avant $\dfrac{8}{3} \approx 2{,}67$ et l’autre après.

  > **6. Démarche.** On refait le calcul de la dérivée avec $a$ à la place de $4$, et on cherche où elle change de signe.

  Pour $f_a(x) = x\sqrt{a - x}$ sur $\interfo{0}{a}$ :

  $$
  \begin{aligned}
  f_a'(x) &= \sqrt{a - x} - \frac{x}{2\sqrt{a - x}} \\
  &= \frac{2(a - x) - x}{2\sqrt{a - x}} \\
  &= \frac{2a - 3x}{2\sqrt{a - x}}.
  \end{aligned}
  $$

  $f_a$ est croissante sur $\interff{0}{\frac{2a}{3}}$ et décroissante sur $\interff{\frac{2a}{3}}{a}$ : le maximum est atteint pour une largeur $x = \dfrac{2a}{3}$, les deux tiers de $a$, quelle que soit la valeur de $a$.

  **À retenir.** Pour dériver une fonction qui contient $\sqrt{ax + b}$, on utilise la formule de $g(ax + b)$, puis on réduit au même dénominateur grâce à $\sqrt{X} \times \sqrt{X} = X$. Pour résoudre une équation avec une racine carrée, on élève au carré **seulement si les deux membres sont positifs** ; sinon, on risque d’ajouter des solutions.
---
