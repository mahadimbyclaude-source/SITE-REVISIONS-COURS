---
titre: Un circuit mixte
type: application
notion: Associations de résistances
difficulte: Moyen
ordre: 5

enonce: |
  Un générateur de $9,0$ V alimente une résistance $R_1 = 220$ Ω, en série avec l’ensemble de deux résistances $R_2 = 330$ Ω et $R_3 = 470$ Ω branchées en dérivation (comme dans le schéma du cours).

  1. Calculer la résistance équivalente à $R_2$ et $R_3$ en parallèle, puis la résistance équivalente du circuit.
  2. Calculer l’intensité $I$ du courant débité par le générateur.
  3. Calculer la tension $U_1$ aux bornes de $R_1$, puis la tension $U_{BC}$ aux bornes de l’ensemble $R_2$, $R_3$.
  4. Calculer les intensités $I_2$ et $I_3$, puis vérifier la loi des nœuds.

indices:
  - |
    $R_{23} = \dfrac{R_2\,R_3}{R_2 + R_3}$, puis $R_\text{éq} = R_1 + R_{23}$ et $I = \dfrac{U}{R_\text{éq}}$.
  - |
    $U_{BC} = U - U_1$ (loi des mailles), puis $I_2 = \dfrac{U_{BC}}{R_2}$ et $I_3 = \dfrac{U_{BC}}{R_3}$.

correction: |
  > **1. Démarche.** Parallèle puis série.

  $R_{23} = \dfrac{330 \times 470}{800} \approx 194$ Ω, et $R_\text{éq} = 220 + 194 = 414$ Ω.

  > **2. Démarche.** Loi d’Ohm pour la résistance équivalente.

  $I = \dfrac{9,0}{414} \approx 0,0217$ A $= 21,7$ mA.

  > **3. Démarche.** Loi d’Ohm pour $R_1$, puis loi des mailles.

  $U_1 = 220 \times 0,0217 \approx 4,78$ V et $U_{BC} = 9,0 - 4,78 \approx 4,22$ V.

  > **4. Démarche.** Loi d’Ohm dans chaque branche.

  $I_2 = \dfrac{4,22}{330} \approx 12,8$ mA et $I_3 = \dfrac{4,22}{470} \approx 9,0$ mA. On vérifie : $12,8 + 9,0 = 21,8$ mA $\approx I$ (l’écart vient des arrondis).

  **À retenir.** Pour résoudre un circuit mixte : réduire à une résistance équivalente, calculer le courant principal, puis revenir aux branches avec la loi d’Ohm, la loi des mailles et la loi des nœuds.
---
