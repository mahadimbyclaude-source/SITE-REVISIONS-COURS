---
titre: Composantes d’une force
type: application
notion: Modéliser une action mécanique
difficulte: Facile
ordre: 2

enonce: |
  On travaille dans un repère $(x, y)$, l’axe $x$ horizontal vers la droite et l’axe $y$ vertical vers le haut.

  1. Une force de $200$ N fait un angle de $30°$ avec l’axe $x$, vers le haut. Calculer ses composantes.
  2. Une force a pour composantes $F_x = 120$ N et $F_y = 160$ N. Calculer sa norme et l’angle qu’elle fait avec l’axe $x$.
  3. On ajoute à la force de la question 2 une force de composantes $(-50\ ;\ 40)$ en newtons. Calculer les composantes, puis la norme de la somme. Peut-on obtenir cette norme en additionnant les normes des deux forces ?

indices:
  - |
    $F_x = F\cos\alpha$, $F_y = F\sin\alpha$, et $F = \sqrt{F_x^2 + F_y^2}$, $\tan\alpha = \dfrac{F_y}{F_x}$.
  - |
    Pour additionner deux forces, on additionne leurs composantes.

correction: |
  > **1. Démarche.** $F_x = F\cos\alpha$ et $F_y = F\sin\alpha$.

  $F_x = 200\cos 30° \approx 173$ N et $F_y = 200\sin 30° = 100$ N.

  > **2. Démarche.** Théorème de Pythagore pour la norme, tangente pour l’angle.

  $F = \sqrt{120^2 + 160^2} = \sqrt{40\,000} = 200$ N, et $\tan\alpha = \dfrac{160}{120}$, donc $\alpha \approx 53°$.

  > **3. Démarche.** On additionne les composantes, puis on calcule la norme.

  La somme a pour composantes $(120 - 50\ ;\ 160 + 40) = (70\ ;\ 200)$, donc une norme $\sqrt{70^2 + 200^2} \approx 212$ N. La seconde force a pour norme $\sqrt{50^2 + 40^2} \approx 64$ N : la somme des normes, $264$ N, est différente. On ne peut pas additionner les normes de forces qui n’ont pas la même direction.

  **À retenir.** On décompose une force en composantes avec $\cos$ et $\sin$ ; on additionne des forces composante par composante, jamais en additionnant leurs normes (sauf si elles ont même direction et même sens).
---
