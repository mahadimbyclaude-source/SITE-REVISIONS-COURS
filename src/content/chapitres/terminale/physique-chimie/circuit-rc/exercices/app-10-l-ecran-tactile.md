---
titre: L’écran tactile
type: application
notion: Capteur capacitif
difficulte: Moyen
ordre: 10

enonce: |
  Sous chaque zone d’un écran tactile se trouve un condensateur de capacité $C_0 = 10$ pF. Quand un doigt touche l’écran, la capacité augmente de $5,0$ pF. Le circuit de détection charge ce condensateur à travers une résistance de $1,0$ MΩ.

  1. Calculer le temps caractéristique sans doigt, puis avec le doigt.
  2. Le circuit mesure la durée nécessaire pour que $u_C$ atteigne $63$ % de $E$. Quelles valeurs mesure-t-il ?
  3. Expliquer comment l’écran détecte le toucher.
  4. Pourquoi un écran tactile ne réagit-il pas à un doigt ganté ?

indices:
  - |
    $\tau = R\,C$, avec $1$ pF $= 10^{-12}$ F.
  - |
    Le doigt, conducteur, modifie la capacité.

correction: |
  > **1. Démarche.** $\tau = 1,0 \times 10^{6} \times C$.

  Sans doigt : $\tau = 1,0 \times 10^{-5}$ s $= 10$ µs ; avec : $15$ µs.

  > **2. Démarche.** Définition de $\tau$.

  $10$ µs sans contact, $15$ µs avec.

  > **3. Démarche.** Comparaison.

  Le circuit compare la durée de charge mesurée à la valeur de référence : si elle augmente nettement, la zone est touchée.

  > **4. Démarche.** Le gant est isolant.

  Le gant isole le doigt : la capacité de la zone n’est presque pas modifiée.

  **À retenir.** Un capteur capacitif traduit une grandeur en capacité, mesurée par le temps caractéristique d’un circuit RC.
---
