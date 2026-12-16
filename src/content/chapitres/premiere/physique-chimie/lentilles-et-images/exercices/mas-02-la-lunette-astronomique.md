---
titre: La lunette astronomique
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - lentilles-et-images
  - Trigonométrie (spé maths)
ordre: 2
enonce: |
  Une lunette astronomique est formée de deux lentilles convergentes de même axe optique :

  - l’**objectif** $L_1$, de distance focale $f'_1 = 900$ mm, tourné vers le ciel ;
  - l’**oculaire** $L_2$, de distance focale $f'_2 = 10$ mm, contre lequel on place l’œil.

  La lunette est réglée de façon que le foyer image $F'_1$ de l’objectif soit confondu avec le foyer objet $F_2$ de l’oculaire. On observe la Lune, dont le diamètre apparent (l’angle sous lequel on la voit à l’œil nu) vaut $\alpha = 0,52°$.

  **Partie A. L’image intermédiaire**

  1. Où se forme l’image de la Lune donnée par l’objectif ? Justifier.
  2. En considérant les rayons qui passent par le centre optique $O_1$, montrer que la taille de cette image intermédiaire vaut $A_1B_1 = f'_1 \times \tan\alpha$. La calculer.
  3. Quelle est la longueur de la lunette (distance entre les deux lentilles) ?

  **Partie B. L’image finale**

  4. L’image intermédiaire est située dans le plan focal objet de l’oculaire. Où l’oculaire en donne-t-il une image ? Pourquoi est-ce confortable pour l’œil ?
  5. L’œil voit l’image finale sous un angle $\alpha'$. En considérant le rayon issu de $B_1$ qui passe par le centre optique $O_2$ de l’oculaire, montrer que $\tan\alpha' = \dfrac{A_1B_1}{f'_2}$.
  6. Le **grossissement** de la lunette est $G = \dfrac{\alpha'}{\alpha}$. Pour de petits angles, $\tan\alpha \approx \alpha$ (en radians). Montrer que $G \approx \dfrac{f'_1}{f'_2}$, puis le calculer.
  7. Sous quel angle voit-on la Lune dans la lunette ? Peut-on la voir en entier ?

  **Partie C. Un mauvais réglage**

  8. Un observateur myope rapproche l’oculaire : l’image intermédiaire se trouve maintenant à $9,5$ mm de l’oculaire, entre son foyer objet et lui. Calculer la position de l’image finale. Est-elle réelle ou virtuelle ? Pourquoi ce réglage convient-il à un myope ?
indices:
  - |
    Piste générale : la Lune est très éloignée : tous les rayons issus d’un même point de la Lune arrivent parallèles entre eux. Un rayon qui passe par le centre optique n’est pas dévié. Un objet placé au foyer objet d’une lentille donne une image à l’infini.
  - |
    Plus précis : l’image intermédiaire est dans le plan focal image de $L_1$ : $A_1B_1 = 900 \times \tan(0,52°) \approx 8,2$ mm. Longueur : $f'_1 + f'_2 = 910$ mm. Pour la partie C : $\overline{O_2A_1} = -9,5$ mm et $f'_2 = 10$ mm.
correction: |
  > **1. Démarche.** La Lune est un objet à l’infini : son image par une lentille convergente est dans le plan focal image.

  La Lune est si éloignée que $\dfrac{1}{\overline{O_1A}} \approx 0$ : la relation de conjugaison donne $\overline{O_1A_1} = f'_1$. L’image $A_1B_1$ se forme dans le plan focal image de l’objectif, à $900$ mm de celui-ci.

  > **2. Démarche.** Le rayon issu du bord $B$ de la Lune qui passe par $O_1$ n’est pas dévié : il fait l’angle $\alpha$ avec l’axe et atteint le plan focal en $B_1$.

  Les rayons venant du centre de la Lune arrivent parallèles à l’axe et convergent en $F'_1 = A_1$. Ceux venant du bord $B$ arrivent avec l’angle $\alpha$ ; celui qui passe par $O_1$ n’est pas dévié et coupe le plan focal en $B_1$. Dans le triangle $O_1A_1B_1$, rectangle en $A_1$ :

  $$
  A_1B_1 = O_1A_1 \times \tan\alpha = f'_1 \times \tan\alpha = 900 \times \tan(0,52°) \approx 8,2\ \text{mm}.
  $$

  > **3. Démarche.** $F'_1$ est à $f'_1$ après $L_1$, et $F_2$ est à $f'_2$ avant $L_2$ ; ces deux points sont confondus.

  $O_1O_2 = O_1F'_1 + F_2O_2 = f'_1 + f'_2 = 900 + 10 = 910$ mm.

  > **4. Démarche.** Un objet situé au foyer objet donne une image à l’infini.

  $A_1B_1$ est dans le plan focal objet de l’oculaire : son image est rejetée à l’infini. Les rayons qui sortent de la lunette sont parallèles, comme s’ils venaient d’un objet très éloigné : l’œil normal les voit nettement sans accommoder, donc sans fatigue.

  > **5. Démarche.** Le rayon issu de $B_1$ passant par $O_2$ n’est pas dévié ; les rayons sortants issus de $B_1$ lui sont tous parallèles.

  Tous les rayons issus de $B_1$ ressortent parallèles au rayon $B_1O_2$, non dévié. Ce rayon fait avec l’axe l’angle $\alpha'$ ; dans le triangle $O_2A_1B_1$, rectangle en $A_1$, avec $O_2A_1 = f'_2$ : $\tan\alpha' = \dfrac{A_1B_1}{f'_2}$.

  > **6. Démarche.** On remplace $A_1B_1$ par $f'_1\tan\alpha$, puis on utilise l’approximation des petits angles.

  $$
  \tan\alpha' = \frac{f'_1\,\tan\alpha}{f'_2} \iff \alpha' \approx \frac{f'_1}{f'_2}\,\alpha \iff G = \frac{\alpha'}{\alpha} \approx \frac{f'_1}{f'_2} = \frac{900}{10} = 90.
  $$

  > **7. Démarche.** On calcule $\alpha'$, en vérifiant si l’approximation reste valable.

  Avec $G = 90$, on trouverait $\alpha' \approx 90 \times 0,52° \approx 47°$ ; un calcul exact donne $\tan\alpha' = \dfrac{8,17}{10} \approx 0,82$, soit $\alpha' \approx 39°$ (l’angle n’est plus petit, l’approximation est grossière). La Lune occupe une grande partie du champ de vision, mais le champ d’un oculaire réel est souvent limité à $40°$ à $50°$ : on la voit tout juste en entier.

  > **8. Démarche.** Relation de conjugaison pour l’oculaire avec $\overline{O_2A_1} = -9,5$ mm, puis interprétation du signe.

  $$
  \frac{1}{\overline{O_2A'}} = \frac{1}{10} + \frac{1}{-9,5} = \frac{9,5 - 10}{95} = -\frac{1}{190} \iff \overline{O_2A'} = -190\ \text{mm}.
  $$

  $\overline{O_2A'} < 0$ : l’image finale est **virtuelle**, à $19$ cm devant l’oculaire, du côté de l’objet. Un œil myope ne voit pas nettement les objets éloignés, mais voit bien les objets proches : une image située à $19$ cm, plutôt qu’à l’infini, lui convient.

  **À retenir.** Dans une lunette réglée « à l’infini », l’objectif forme une image de l’astre dans son plan focal, que l’oculaire, utilisé comme une loupe, renvoie à l’infini. Le grossissement vaut $\dfrac{f'_1}{f'_2}$ : un objectif de grande distance focale et un oculaire de petite distance focale.
---
