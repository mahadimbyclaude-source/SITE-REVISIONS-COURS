---
titre: Calculer un travail
type: application
notion: Travail d’une force
difficulte: Facile
ordre: 3

enonce: |
  Données : $\cos 20^\circ \approx 0,94$ ; $\cos 40^\circ \approx 0,77$ ; $\cos 60^\circ = 0,50$.

  1. Une voyageuse tire sa valise sur $100$ m en ligne droite, avec une force de $40$ N inclinée de $40^\circ$ par rapport au sol. Calculer le travail de cette force.
  2. Autrefois, des chevaux tiraient les péniches depuis la berge d’un canal. Un cheval exerce, par l’intermédiaire d’une corde inclinée de $20^\circ$ par rapport à la direction du canal, une force de $2\,000$ N. Calculer le travail de cette force sur $1,0$ km.
  3. Pourquoi le cheval aurait-il intérêt à marcher le plus près possible du canal ?
  4. Un enfant tire un traîneau avec une force de $60$ N, inclinée de $60^\circ$ par rapport au sol, sur $50$ m. La force de frottement de la neige vaut $25$ N. Calculer le travail de chacune de ces deux forces.

indices:
  - |
    $W_{AB}(\vec{F}) = F \times AB \times \cos\alpha$, avec $AB$ en mètres.
  - |
    La force de frottement est opposée au déplacement : $\alpha = 180^\circ$ et $\cos\alpha = -1$.

correction: |
  > **1. Démarche.** On applique $W = F \times AB \times \cos\alpha$.

  $$
  W = 40 \times 100 \times \cos 40^\circ \approx 40 \times 100 \times 0,77 \approx 3,1 \times 10^{3}\ \text{J}
  $$

  > **2. Démarche.** Même formule, avec $AB = 1\,000$ m.

  $$
  W = 2\,000 \times 1\,000 \times 0,94 \approx 1,9 \times 10^{6}\ \text{J}
  $$

  > **3. Démarche.** On regarde comment l’angle influe sur le travail.

  Plus le cheval est près du canal, plus la corde est parallèle au déplacement : $\alpha$ diminue, $\cos\alpha$ se rapproche de $1$ et, pour la même force, le travail utile est plus grand. Une partie de la force, perpendiculaire au canal, ne sert qu’à tirer la péniche vers la berge.

  > **4. Démarche.** On calcule le travail de chaque force avec son propre angle.

  $$
  W(\vec{F}) = 60 \times 50 \times 0,50 = 1,5 \times 10^{3}\ \text{J}, \qquad W(\vec{f}) = 25 \times 50 \times (-1) = -1,25 \times 10^{3}\ \text{J}
  $$

  Le travail de traction est moteur, celui du frottement résistant.

  **À retenir.** $W = F \times AB \times \cos\alpha$ : à force égale, le travail est maximal quand la force est parallèle au déplacement. Une force de frottement opposée au déplacement a un travail $-f \times AB$.
---
