---
titre: Établir l’équation de la charge
type: application
notion: Circuit RC
difficulte: Moyen
ordre: 3

enonce: |
  Un circuit série comprend un générateur idéal de tension $E$, un interrupteur K, un conducteur ohmique de résistance $R$ et un condensateur de capacité $C$. On ferme K à $t = 0$.

  1. Écrire la loi des mailles.
  2. Exprimer $u_R$ en fonction de $i$, puis $i$ en fonction de $u_C$.
  3. En déduire l’équation différentielle vérifiée par $u_C$.
  4. Que vaut $\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$ à la fin de la charge ? En déduire la valeur finale de $u_C$ et de $i$.

indices:
  - |
    $i = \dfrac{\mathrm{d}q}{\mathrm{d}t}$ et $q = C\,u_C$.
  - |
    En régime permanent, les grandeurs ne varient plus.

correction: |
  > **1. Démarche.** Somme des tensions.

  $E = u_R + u_C$.

  > **2. Démarche.** Loi d’Ohm et définition de $i$.

  $u_R = R\,i$ et $i = \dfrac{\mathrm{d}q}{\mathrm{d}t} = C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$.

  > **3. Démarche.** On remplace.

  $R\,C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t} + u_C = E$.

  > **4. Démarche.** $\dfrac{\mathrm{d}u_C}{\mathrm{d}t} = 0$.

  $u_C = E$ et $i = C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t} = 0$ : le condensateur chargé bloque le courant.

  **À retenir.** Loi des mailles, loi d’Ohm et $i = C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t}$ donnent l’équation du circuit RC.
---
