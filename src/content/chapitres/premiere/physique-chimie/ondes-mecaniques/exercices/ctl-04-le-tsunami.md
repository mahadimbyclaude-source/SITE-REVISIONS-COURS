---
titre: Le tsunami
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - ondes-mecaniques
ordre: 4

enonce: |
  Un séisme sous-marin soulève brutalement le fond de l’océan et crée un tsunami : une onde qui se propage à la surface de l’eau. En plein océan, sa célérité vaut environ $200$ m·s⁻¹, sa période $15$ min, et sa hauteur ne dépasse pas $1$ m.

  Donnée : célérité des ondes sismiques P dans la croûte terrestre $v_\mathrm{P} = 6,0$ km·s⁻¹.

  1. Le tsunami est-il une onde mécanique ? Transporte-t-il de l’eau d’un bout à l’autre de l’océan ?
  2. Convertir la célérité du tsunami en km·h⁻¹ et la comparer à celle d’un avion de ligne ($900$ km·h⁻¹).
  3. Calculer la longueur d’onde du tsunami en plein océan.
  4. Une côte se trouve à $1\,800$ km de l’épicentre. Calculer la durée que met le tsunami pour l’atteindre.
  5. Les ondes sismiques P, enregistrées par une station sur cette côte, permettent de détecter le séisme. Au bout de combien de temps arrivent-elles ? De combien de temps dispose-t-on pour donner l’alerte et évacuer ?
  6. Un bateau en plein océan voit-il passer le tsunami ? Justifier à l’aide de la période, de la longueur d’onde et de la hauteur de l’onde.
  7. Près de la côte, l’eau est peu profonde et la célérité tombe à $15$ m·s⁻¹ ; la période ne change pas. Calculer la nouvelle longueur d’onde. En déduire, qualitativement, pourquoi la vague devient beaucoup plus haute.

indices:
  - |
    $\lambda = v\,T$, avec $T$ en secondes.
  - |
    $\Delta t = \dfrac{d}{v}$ ; penser à utiliser des unités cohérentes.
  - |
    L’énergie transportée par un motif de l’onde se retrouve concentrée sur une longueur beaucoup plus courte.

correction: |
  > **Démarche générale.** On applique les relations $v = \dfrac{d}{\Delta t}$ et $\lambda = v\,T$ à une onde de très grande longueur d’onde, puis on compare les durées de propagation des ondes sismiques et du tsunami.

  > **1. Démarche.** On applique la définition d’une onde mécanique.

  Oui : c’est une perturbation de la surface de l’eau qui se propage. Comme toute onde mécanique, il transporte de l’énergie, mais pas l’eau elle-même à travers l’océan.

  > **2. Démarche.** On multiplie par $3,6$.

  $200 \times 3,6 = 720$ km·h⁻¹ : presque la vitesse d’un avion de ligne.

  > **3. Démarche.** $\lambda = v\,T$ avec $T = 15 \times 60 = 900$ s.

  $$
  \lambda = 200 \times 900 = 1,8 \times 10^{5}\ \text{m} = 180\ \text{km}
  $$

  > **4. Démarche.** $\Delta t = \dfrac{d}{v}$.

  $$
  \Delta t = \frac{1,8 \times 10^{6}}{200} = 9,0 \times 10^{3}\ \text{s} = 2,5\ \text{h}
  $$

  > **5. Démarche.** Même calcul pour les ondes P, puis on compare.

  $$
  \Delta t_\mathrm{P} = \frac{1\,800}{6,0} = 300\ \text{s} = 5,0\ \text{min}
  $$

  Les ondes P arrivent $5$ min après le séisme, le tsunami au bout de $2$ h $30$ min : on dispose d’environ $2$ h $25$ min pour alerter et évacuer.

  > **6. Démarche.** On regarde à quelle vitesse la surface de l’eau monte sous le bateau.

  Le bateau monte d’au plus $1$ m pendant une demi-période, soit $7,5$ min, sur une vague longue de $180$ km : cette montée est imperceptible au milieu des vagues ordinaires. Le tsunami passe inaperçu en plein océan.

  > **7. Démarche.** $\lambda = v\,T$ avec la même période.

  $$
  \lambda = 15 \times 900 = 1,35 \times 10^{4}\ \text{m} \approx 14\ \text{km}
  $$

  La longueur d’onde est divisée par plus de $13$. L’énergie d’un motif, qui s’étalait sur $180$ km, se concentre sur environ $14$ km : l’eau s’accumule et la vague devient beaucoup plus haute, jusqu’à plusieurs mètres, voire dizaines de mètres.

  **À retenir.** La relation $\lambda = v\,T$ s’applique à toutes les ondes périodiques : quand la célérité diminue à période constante, la longueur d’onde diminue. Des ondes de célérités différentes permettent d’anticiper l’arrivée de la plus lente.
---
