---
titre: Deux boules qui se repoussent
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - interactions-et-champs
  - mouvement-et-forces
  - Trigonométrie (spé maths)
ordre: 2
enonce: |
  Deux petites boules identiques, de masse $m = 0,20$ g, sont suspendues au même point $O$ par deux fils isolants de longueur $L = 50$ cm. On les électrise avec la même charge $q$ : elles se repoussent et s’immobilisent à une distance $d = 6,0$ cm l’une de l’autre. Chaque fil fait alors un angle $\alpha$ avec la verticale.

  Données : $g = 9,8$ N·kg⁻¹ ; $k = 9,0 \times 10^{9}$ N·m²·C⁻² ; $e = 1,6 \times 10^{-19}$ C. On assimile les boules à des points.

  **Partie A. L’équilibre**

  1. Faire l’inventaire des forces qui s’exercent sur une boule, et les représenter sur un schéma.
  2. La boule est immobile. Que peut-on dire de la somme des forces qu’elle subit ? En construisant cette somme (on placera les vecteurs bout à bout), montrer que la force électrique $F$ et le poids $P$ vérifient $\tan\alpha = \dfrac{F}{P}$.
  3. Exprimer $\sin\alpha$ en fonction de $d$ et $L$. Calculer $\alpha$, puis $F$.

  **Partie B. La charge des boules**

  4. En déduire la valeur de la charge $q$. Combien d’électrons ont été arrachés à chaque boule (si $q > 0$) ?
  5. La force électrique entre les boules est-elle comparable à la force de gravitation qu’elles exercent l’une sur l’autre ? ($G = 6,67 \times 10^{-11}$ N·m²·kg⁻²)

  **Partie C. On partage une charge**

  On touche l’une des boules avec une troisième boule identique, neutre, tenue par un manche isolant : la charge se partage équitablement entre les deux boules en contact. Puis on éloigne la troisième boule.

  6. Quelles sont les nouvelles charges des deux boules suspendues ? Les deux fils font-ils toujours le même angle avec la verticale ? Justifier à l’aide du principe des actions réciproques.
  7. Pour de petits angles, on admet que $\tan\alpha \approx \sin\alpha$. Montrer que la distance $d$ entre les boules vérifie alors $d^3 = \dfrac{2\,k\,q_1\,q_2\,L}{m\,g}$, où $q_1$ et $q_2$ sont leurs charges.
  8. En déduire la nouvelle distance $d'$ entre les boules, sans recalculer $q$.
indices:
  - |
    Piste générale : trois forces : le poids (vertical), la tension du fil (le long du fil) et la force électrique (horizontale, le long de la droite qui joint les boules). Immobile : la somme des forces est nulle, donc les trois vecteurs mis bout à bout forment un triangle fermé, rectangle.
  - |
    Plus précis : dans le triangle des forces, l’angle entre la tension et la verticale est $\alpha$ : $\tan\alpha = \dfrac{F}{P}$. Géométriquement, $\sin\alpha = \dfrac{d}{2L}$. Pour la partie C : $m\,g\,\dfrac{d}{2L} = k\,\dfrac{q_1\,q_2}{d^2}$, et $q_1\,q_2$ est divisé par $2$, donc $d^3$ aussi.
correction: |
  > **1. Démarche.** On liste les actions exercées sur une boule : par la Terre, par le fil, par l’autre boule.

  - Le poids $\vec{P}$, vertical, vers le bas, de valeur $P = m\,g$ ;
  - la tension $\vec{T}$ du fil, dirigée le long du fil, de la boule vers $O$ ;
  - la force électrique $\vec{F}$ exercée par l’autre boule, horizontale (les boules sont à la même hauteur), dirigée vers l’extérieur puisqu’elles se repoussent.

  > **2. Démarche.** Principe d’inertie : immobile, donc $\sum\vec{F} = \vec{0}$. Les trois vecteurs bout à bout reviennent au point de départ.

  $\vec{P} + \vec{T} + \vec{F} = \vec{0}$. Bout à bout, $\vec{P}$ (vertical) puis $\vec{F}$ (horizontal) puis $\vec{T}$ forment un triangle fermé, rectangle à l’angle entre $\vec{P}$ et $\vec{F}$. Le vecteur $\vec{T}$, parallèle au fil, fait l’angle $\alpha$ avec la verticale, donc avec $\vec{P}$. Dans ce triangle rectangle, le côté opposé à l’angle $\alpha$ est $F$ et le côté adjacent est $P$ : $\tan\alpha = \dfrac{F}{P}$.

  > **3. Démarche.** Le fil, la verticale passant par $O$ et la demi-distance entre les boules forment un triangle rectangle.

  La boule est à la distance horizontale $\dfrac{d}{2}$ de la verticale passant par $O$, et le fil a pour longueur $L$ : $\sin\alpha = \dfrac{d}{2L} = \dfrac{0,030}{0,50} = 0,060$, donc $\alpha \approx 3,4°$. Alors

  $$
  F = P\,\tan\alpha = 0,20 \times 10^{-3} \times 9,8 \times \tan(3,44°) \approx 1,96 \times 10^{-3} \times 0,0601 \approx 1,2 \times 10^{-4}\ \text{N}.
  $$

  > **4. Démarche.** Loi de Coulomb avec deux charges égales : $F = k\,\dfrac{q^2}{d^2}$, d’où $q = d\,\sqrt{\dfrac{F}{k}}$.

  $$
  q = 0,060 \times \sqrt{\frac{1,18 \times 10^{-4}}{9,0 \times 10^{9}}} \approx 6,9 \times 10^{-9}\ \text{C}.
  $$

  Nombre d’électrons arrachés : $N = \dfrac{q}{e} \approx \dfrac{6,9 \times 10^{-9}}{1,6 \times 10^{-19}} \approx 4,3 \times 10^{10}$. C’est énorme en nombre, mais infime devant le nombre d’électrons d’une boule (de l’ordre de $10^{23}$).

  > **5. Démarche.** Loi de gravitation avec deux masses de $0,20$ g à $6,0$ cm.

  $$
  F_\text{grav} = G\,\frac{m^2}{d^2} = 6,67 \times 10^{-11} \times \frac{\left(0,20 \times 10^{-3}\right)^2}{0,060^2} \approx 7,4 \times 10^{-16}\ \text{N},
  $$

  environ $10^{11}$ fois plus faible que la force électrique : elle est totalement négligeable.

  > **6. Démarche.** La charge $q$ se partage en deux ; puis on applique le principe des actions réciproques aux forces électriques.

  La boule touchée garde $\dfrac{q}{2}$, l’autre garde $q$. Mais la force exercée par la boule 1 sur la boule 2 a la même valeur que celle exercée par la boule 2 sur la boule 1 (principe des actions réciproques) : $F = k\,\dfrac{q \times \frac{q}{2}}{d'^2}$ pour les deux. Les deux boules ont le même poids et subissent des forces électriques de même valeur : les deux fils font toujours le même angle avec la verticale.

  > **7. Démarche.** On combine $\tan\alpha = \dfrac{F}{P}$, l’approximation $\tan\alpha \approx \sin\alpha = \dfrac{d}{2L}$ et la loi de Coulomb.

  $$
  \frac{d}{2L} \approx \frac{F}{m\,g} = \frac{k\,q_1\,q_2}{m\,g\,d^2} \iff d^3 = \frac{2\,k\,q_1\,q_2\,L}{m\,g}.
  $$

  > **8. Démarche.** Seul le produit $q_1\,q_2$ change : il est divisé par $2$, donc $d^3$ aussi.

  $$
  d'^3 = \frac{d^3}{2} \iff d' = \frac{d}{2^{\frac{1}{3}}} \approx \frac{6,0}{1,26} \approx 4,8\ \text{cm}.
  $$

  Un calcul sans approximation donne la même valeur à $0,01$ cm près : l’angle est bien petit.

  **À retenir.** Un objet immobile subit des forces de somme nulle : mises bout à bout, elles forment un polygone fermé, ce qui permet de trouver une force inconnue par la trigonométrie. La force électrique entre objets électrisés est immensément plus grande que leur attraction gravitationnelle.
---
