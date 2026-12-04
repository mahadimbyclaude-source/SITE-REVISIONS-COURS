---
titre: Le travail du poids
type: application
notion: Travail d’une force
difficulte: Moyen
ordre: 4

enonce: |
  Donnée : $g = 9,81$ N·kg⁻¹.

  Un randonneur de $75$ kg (sac compris) part d’un refuge situé à $1\,050$ m d’altitude pour atteindre un col à $1\,850$ m. Il peut prendre un sentier court et raide ou un sentier long et en lacets.

  1. Calculer le travail du poids du randonneur pendant la montée par le sentier court. Est-il moteur ou résistant ?
  2. Que vaut ce travail par le sentier en lacets ? Justifier.
  3. Calculer le travail du poids pendant la descente du col au refuge.
  4. Que vaut le travail du poids sur l’aller-retour complet ?
  5. Une balle est lancée verticalement vers le haut et retombe dans la main du lanceur. Que vaut le travail de son poids entre le lancer et le retour dans la main ?

indices:
  - |
    Avec un axe $z$ vertical orienté vers le haut : $W_{AB}(\vec{P}) = m\,g\,(z_A - z_B)$.
  - |
    Le poids est une force conservative : son travail ne dépend que des altitudes de départ et d’arrivée.

correction: |
  > **1. Démarche.** On applique $W_{AB}(\vec{P}) = m\,g\,(z_A - z_B)$, avec A le refuge et B le col.

  $$
  W = 75 \times 9,81 \times (1\,050 - 1\,850) \approx -5,9 \times 10^{5}\ \text{J}
  $$

  Le travail est négatif : il est **résistant**, car le randonneur monte.

  > **2. Démarche.** Le travail du poids ne dépend pas du chemin suivi.

  Il vaut aussi $-5,9 \times 10^{5}$ J : le randonneur part et arrive aux mêmes altitudes. Le sentier en lacets est moins pénible car l’effort est réparti sur une plus longue distance, mais le travail du poids est le même.

  > **3. Démarche.** On échange les altitudes de départ et d’arrivée.

  $$
  W = 75 \times 9,81 \times (1\,850 - 1\,050) \approx +5,9 \times 10^{5}\ \text{J}
  $$

  Le travail est **moteur**.

  > **4. Démarche.** On additionne les travaux de la montée et de la descente.

  $W = -5,9 \times 10^{5} + 5,9 \times 10^{5} = 0$ : sur un trajet fermé (retour au point de départ), le travail du poids est nul.

  > **5. Démarche.** Même raisonnement : la balle revient à son altitude de départ.

  Le travail du poids est **nul** : résistant pendant la montée, moteur pendant la descente, les deux se compensent exactement.

  **À retenir.** Le travail du poids $m\,g\,(z_A - z_B)$ ne dépend que des altitudes de départ et d’arrivée : il est le même quel que soit le chemin, et nul sur un trajet qui revient au point de départ. C’est la définition d’une force conservative.
---
