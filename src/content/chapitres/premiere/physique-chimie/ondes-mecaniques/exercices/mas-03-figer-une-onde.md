---
titre: Figer une onde avec un stroboscope
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - ondes-mecaniques
ordre: 3
enonce: |
  Dans une cuve à ondes, un vibreur frappe la surface de l’eau $f = 20$ fois par seconde et crée des rides rectilignes et parallèles, qui se propagent. On éclaire la cuve avec un stroboscope : une lampe qui émet des éclairs très brefs, à une fréquence $f_\text{s}$ réglable. Entre deux éclairs, l’observateur ne voit rien ; son cerveau relie les images successives.

  **Partie A. L’immobilité apparente**

  1. Pour $f_\text{s} = 20$ Hz, la surface de l’eau paraît immobile. Expliquer pourquoi.
  2. On mesure alors la distance entre la première et la sixième ride : $7,5$ cm. Calculer la longueur d’onde, puis la célérité des ondes à la surface de l’eau.
  3. Pour $f_\text{s} = 10$ Hz, la surface paraît encore immobile. Pourquoi ? Et pour $f_\text{s} = 40$ Hz, qu’observe-t-on ? On pourra comparer la distance parcourue par l’onde entre deux éclairs à la longueur d’onde.

  **Partie B. Le mouvement apparent**

  4. Pour $f_\text{s} = 19$ Hz, calculer la distance parcourue par les rides entre deux éclairs. Montrer que l’observateur croit voir les rides avancer lentement, et calculer leur célérité apparente.
  5. Pour $f_\text{s} = 21$ Hz, que croit voir l’observateur ? Calculer la célérité apparente.
  6. Ce phénomène explique pourquoi, dans certains films, les roues des voitures semblent tourner à l’envers. Expliquer, sachant qu’une caméra prend $24$ images par seconde.

  **Partie C. Une profondeur variable**

  7. Dans une partie de la cuve, l’eau est moins profonde, et la longueur d’onde mesurée (à $f_\text{s} = 20$ Hz) n’est plus que de $1,1$ cm. La fréquence a-t-elle changé ? Calculer la nouvelle célérité. Que peut-on dire de l’influence de la profondeur ?
indices:
  - |
    Piste générale : entre deux éclairs, il s’écoule $\dfrac{1}{f_\text{s}}$ ; pendant ce temps, les rides avancent de $\dfrac{v}{f_\text{s}}$. Si cette distance est un multiple entier de $\lambda$, chaque ride vient exactement à la place d’une autre : l’image est la même à chaque éclair.
  - |
    Plus précis : $5\lambda = 7,5$ cm, donc $\lambda = 1,5$ cm et $v = \lambda\,f = 0,30$ m·s⁻¹. Pour $f_\text{s} = 19$ Hz, les rides avancent de $\dfrac{0,30}{19} \approx 1,579$ cm, soit $\lambda + 0,079$ cm ; le cerveau associe chaque ride à la plus proche.
correction: |
  > **1. Démarche.** On compare la durée entre deux éclairs à la période de l’onde.

  Avec $f_\text{s} = f$, la durée entre deux éclairs est égale à la période de l’onde : pendant ce temps, chaque point de la surface effectue exactement une oscillation et revient dans le même état. Chaque éclair montre la même image : la surface paraît immobile.

  > **2. Démarche.** Entre la première et la sixième ride, il y a $5$ intervalles de longueur $\lambda$ ; puis $v = \lambda\,f$.

  $5\lambda = 7,5$ cm, donc $\lambda = 1,5$ cm, et $v = \lambda\,f = 1,5 \times 10^{-2} \times 20 = 0,30$ m·s⁻¹.

  > **3. Démarche.** On calcule la distance parcourue entre deux éclairs, $\dfrac{v}{f_\text{s}}$, et on la compare à $\lambda$.

  - $f_\text{s} = 10$ Hz : entre deux éclairs, les rides avancent de $\dfrac{0,30}{10} = 3,0$ cm $= 2\lambda$. Chaque ride prend la place de celle qui la précède de deux rangs : l’image est identique, la surface paraît immobile.
  - $f_\text{s} = 40$ Hz : les rides avancent de $0,75$ cm $= \dfrac{\lambda}{2}$. Une ride vient où se trouvait un creux, et inversement : à un éclair sur deux, les crêtes sont décalées d’une demi-longueur d’onde. L’œil superpose les deux images : on croit voir deux fois plus de rides, immobiles, espacées de $0,75$ cm.

  > **4. Démarche.** Distance parcourue entre deux éclairs, comparée à $\lambda$ ; le cerveau associe chaque ride à la ride la plus proche de l’image précédente.

  Entre deux éclairs, les rides avancent de $\dfrac{0,30}{19} \approx 1,579$ cm, soit $\lambda + 0,079$ cm. Le cerveau associe chaque ride à la ride la plus proche sur l’image précédente : il croit qu’elle n’a avancé que de $0,079$ cm. Les rides semblent avancer lentement, dans le sens réel de propagation, à la célérité apparente $0,079 \times 19 \approx 1,5$ cm·s⁻¹.

  > **5. Démarche.** Même raisonnement avec $f_\text{s} = 21$ Hz.

  Les rides avancent de $\dfrac{0,30}{21} \approx 1,429$ cm, soit $\lambda - 0,071$ cm. Chaque ride vient se placer $0,071$ cm **avant** la position de la ride qui la précédait : le cerveau croit voir les rides reculer, à la célérité apparente $0,071 \times 21 \approx 1,5$ cm·s⁻¹, vers le vibreur.

  > **6. Démarche.** La caméra joue le rôle du stroboscope, à $24$ images par seconde ; une roue à rayons est un motif qui se répète.

  Une roue à rayons identiques est un motif périodique. Si, entre deux images ($\dfrac{1}{24}$ s), la roue tourne d’un peu moins que l’écart entre deux rayons, chaque rayon semble avoir légèrement reculé : la roue paraît tourner lentement à l’envers. Si elle tourne d’exactement un écart entre rayons, elle paraît immobile.

  > **7. Démarche.** La fréquence est imposée par la source ; $v = \lambda\,f$.

  La fréquence est imposée par le vibreur : elle ne change pas quand l’onde passe d’une région à l’autre, et la surface paraît toujours immobile à $f_\text{s} = 20$ Hz. La célérité devient $v' = 1,1 \times 10^{-2} \times 20 = 0,22$ m·s⁻¹. Les ondes se propagent moins vite en eau peu profonde : la célérité dépend du milieu, ici de la profondeur. C’est pourquoi les vagues ralentissent et se resserrent en arrivant sur une plage.

  **À retenir.** Un stroboscope de fréquence égale à celle de l’onde (ou à un sous-multiple) « fige » l’onde et permet de mesurer la longueur d’onde. Un léger écart de fréquence donne un mouvement apparent lent, vers l’avant ou vers l’arrière. La fréquence est imposée par la source ; la célérité, et donc la longueur d’onde, dépendent du milieu.
---
