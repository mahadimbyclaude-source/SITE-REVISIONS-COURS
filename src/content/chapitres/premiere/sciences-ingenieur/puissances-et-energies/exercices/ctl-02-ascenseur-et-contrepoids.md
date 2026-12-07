---
titre: L’ascenseur et son contrepoids
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - puissances-et-energies
ordre: 2

enonce: |
  La cabine d’un ascenseur a une masse de $600$ kg et peut transporter $450$ kg (six personnes). Elle est suspendue à un câble qui passe sur une poulie motrice de rayon $R = 0,25$ m ; de l’autre côté pend un **contrepoids** de $825$ kg. Elle se déplace à la vitesse constante de $1$ m·s⁻¹. On prend $g = 9,81$ N·kg⁻¹ et l’on néglige les frottements.

  À vitesse constante, la force que le moteur doit exercer sur le câble vaut $F = |m_\text{cabine} + m_\text{charge} - m_\text{contrepoids}| \times g$.

  **Partie A. Le rôle du contrepoids**

  1. Sans contrepoids, calculer la force puis la puissance nécessaires pour faire monter la cabine pleine.
  2. Avec le contrepoids, calculer la force puis la puissance nécessaires pour faire monter la cabine pleine. Commenter.
  3. Pour quelle charge la force à exercer serait-elle nulle ? Pourquoi choisit-on un contrepoids égal à la masse de la cabine plus la moitié de la charge maximale ?

  **Partie B. La chaîne de puissance**

  Un variateur de vitesse alimente un moteur électrique (rendement $0,88$) qui tourne à $1\,450$ tr/min et entraîne la poulie par un réducteur à roue et vis sans fin (rendement $0,70$).

  4. Associer le réseau électrique, le variateur, le moteur, le réducteur, la poulie et le câble aux fonctions de la chaîne de puissance.
  5. Calculer la vitesse angulaire de la poulie (en rad·s⁻¹ et en tr/min), puis le couple qu’elle doit fournir quand la cabine pleine monte.
  6. Calculer le rapport entre la vitesse de rotation de la poulie et celle du moteur.
  7. Calculer le rendement global, puis la puissance électrique absorbée quand la cabine pleine monte.

  **Partie C. L’énergie consommée**

  8. Une montée de la cabine pleine dure $15$ s. Calculer l’énergie électrique consommée, en kJ puis en Wh.
  9. On estime la consommation journalière à $100$ montées de ce type. Calculer la consommation annuelle et son coût, avec un prix de $0,25$ € par kWh.

indices:
  - |
    Masse totale de la cabine pleine : $1\,050$ kg. En translation, $P = F \times v$. La force est nulle quand la cabine chargée a la même masse que le contrepoids.
  - |
    $\omega_\text{poulie} = \dfrac{v}{R}$ et $C = F \times R$. Les rendements en série se multiplient, puis $P_a = \dfrac{P_u}{\eta_\text{global}}$ et $E = P_a \times \Delta t$.

correction: |
  > **1. Démarche.** Sans contrepoids, le moteur doit compenser tout le poids de la cabine pleine ; puis $P = F \times v$.

  $F = 1\,050 \times 9,81 = 10\,300,5$ N et $P = 10\,300,5 \times 1 \approx 10,3$ kW.

  > **2. Démarche.** On applique la formule donnée avec le contrepoids.

  $F = (600 + 450 - 825) \times 9,81 = 225 \times 9,81 = 2\,207,25$ N et $P = 2\,207,25 \times 1 \approx 2,21$ kW.

  Le contrepoids équilibre la plus grande partie du poids de la cabine : la puissance nécessaire est divisée par environ $4,7$. On peut installer un moteur beaucoup plus petit, qui consomme moins.

  > **3. Démarche.** La force est nulle quand la masse de la cabine chargée est égale à celle du contrepoids.

  $600 + m = 825$ pour $m = 225$ kg, soit la moitié de la charge maximale (environ trois personnes). Avec ce choix, l’écart entre la cabine et le contrepoids ne dépasse jamais $225$ kg, que la cabine soit vide ($825 - 600 = 225$ kg) ou pleine ($1\,050 - 825 = 225$ kg) : la force maximale à fournir est la plus petite possible.

  > **4. Démarche.** On range chaque élément selon ce qu’il fait de l’énergie.

  - Alimenter : réseau électrique ;
  - distribuer : variateur de vitesse (il reçoit les ordres de la chaîne d’information : appel, étage demandé) ;
  - convertir : moteur électrique ;
  - transmettre : réducteur, poulie et câble ; l’effecteur est la cabine.

  > **5. Démarche.** Le câble ne glisse pas sur la poulie : $v = R\,\omega$. Le couple est la force du câble multipliée par le rayon.

  $\omega = \dfrac{v}{R} = \dfrac{1}{0,25} = 4$ rad·s⁻¹, soit $N = \dfrac{60 \times 4}{2\pi} \approx 38,2$ tr/min. $C = F \times R = 2\,207,25 \times 0,25 \approx 552$ N·m. (Vérification : $C \times \omega = 552 \times 4 \approx 2\,207$ W.)

  > **6. Démarche.** On compare les vitesses de rotation de la poulie et du moteur.

  $\dfrac{38,2}{1\,450} \approx 0,026$, soit environ $\dfrac{1}{38}$ : le réducteur divise la vitesse par $38$ environ.

  > **7. Démarche.** Moteur et réducteur sont en série : on multiplie les rendements, puis on remonte la chaîne depuis la puissance utile.

  $\eta_\text{global} = 0,88 \times 0,70 = 0,616$, donc $P_a = \dfrac{2\,207,25}{0,616} \approx 3\,583$ W, soit environ $3,58$ kW.

  > **8. Démarche.** La puissance absorbée est constante pendant la montée : $E = P_a \times \Delta t$.

  $E = 3\,583 \times 15 \approx 53\,750$ J $\approx 53,7$ kJ, soit $\dfrac{53\,750}{3\,600} \approx 14,9$ Wh.

  > **9. Démarche.** On multiplie par le nombre de montées et de jours, puis par le prix du kWh.

  Par jour : $100 \times 14,9 = 1\,490$ Wh $\approx 1,49$ kWh. Par an : $1,49 \times 365 \approx 545$ kWh, soit environ $545 \times 0,25 \approx 136$ €.

  **À retenir.** Un contrepoids réduit la force, donc la puissance, que le moteur doit fournir. Pour dimensionner l’installation, on calcule $P_u = F \times v$, le couple $C = F \times R$ à la poulie, puis $P_a = \dfrac{P_u}{\eta_\text{global}}$ et l’énergie $E = P_a \times \Delta t$.
---
