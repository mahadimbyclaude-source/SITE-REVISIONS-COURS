---
titre: Le vélo à assistance électrique en côte
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - puissances-et-energies
  - Aspects énergétiques des phénomènes mécaniques (physique-chimie)
ordre: 4

enonce: |
  Une cycliste et son vélo à assistance électrique ont une masse totale $m = 90$ kg. Elle monte une côte de pente $5\,\%$ et de longueur $3$ km, à la vitesse constante de $15$ km/h. On prend $g = 9,81$ N·kg⁻¹.

  On admet que la force à fournir à la roue arrière vaut $F = m\,g \times 0,05 + 15$ N : le premier terme compense le poids dans la pente, le second les frottements et l’air.

  Le moteur d’assistance est alimenté par une batterie de $36$ V et $14$ Ah, à travers un contrôleur (rendement $0,95$) ; il agit sur la roue par l’intermédiaire du pédalier et de la chaîne (moteur : rendement $0,80$ ; transmission : rendement $0,95$).

  **Partie A. Puissances**

  1. Calculer la force $F$, puis la puissance à fournir à la roue.
  2. La cycliste fournit elle-même $100$ W à la roue. Quelle puissance le moteur doit-il fournir à la roue ?
  3. Calculer le rendement global de l’assistance, puis la puissance prélevée sur la batterie.

  **Partie B. Énergies**

  4. Calculer la durée de la montée, puis l’énergie prise à la batterie pendant cette montée, en Wh.
  5. La côte s’élève de $3\,000 \times 0,05 = 150$ m. Calculer l’énergie potentielle de pesanteur gagnée et l’énergie dépensée contre les frottements (la force de $15$ N sur $3$ km), en Wh. Comparer leur somme à l’énergie fournie à la roue pendant la montée.
  6. Combien de montées de ce type la batterie permet-elle, si elle est chargée au départ ?

  **Partie C. La réglementation**

  7. En Europe, un vélo à assistance électrique doit avoir un moteur de puissance nominale au plus $250$ W, et l’assistance doit s’arrêter à $25$ km/h. Dans la même côte, la cycliste voudrait monter à $25$ km/h en fournissant toujours $100$ W. Quelle puissance le moteur devrait-il fournir à la roue ? Est-ce possible ?

indices:
  - |
    En translation, $P = F \times v$ avec $v$ en m·s⁻¹. La puissance à la roue est la somme de celle de la cycliste et de celle du moteur.
  - |
    Rendement global : $0,95 \times 0,80 \times 0,95$. $E_{pp} = m\,g\,h$ ; l’énergie dépensée contre une force constante de $15$ N sur $3\,000$ m vaut $15 \times 3\,000$ J ; $1$ Wh $= 3\,600$ J.

correction: |
  > **1. Démarche.** On calcule la force avec la formule donnée, puis $P = F \times v$ avec $v$ en m·s⁻¹.

  $F = 90 \times 9,81 \times 0,05 + 15 = 44,1 + 15 \approx 59,1$ N. $v = \dfrac{15}{3,6} \approx 4,17$ m·s⁻¹, donc $P = 59,1 \times 4,17 \approx 246$ W.

  > **2. Démarche.** La roue reçoit la puissance de la cycliste et celle du moteur : le moteur fournit la différence.

  $P_\text{moteur} = 246 - 100 = 146$ W.

  > **3. Démarche.** Contrôleur, moteur et transmission sont en série : on multiplie les rendements, puis on remonte la chaîne.

  $\eta_\text{global} = 0,95 \times 0,80 \times 0,95 \approx 0,722$, donc $P_\text{batterie} = \dfrac{146}{0,722} \approx 202$ W.

  > **4. Démarche.** On calcule la durée avec la distance et la vitesse, puis $E = P \times \Delta t$ en Wh.

  $\Delta t = \dfrac{3}{15} = 0,2$ h ($12$ min), donc $E_\text{batterie} = 202 \times 0,2 \approx 40,4$ Wh.

  > **5. Démarche.** On calcule les deux énergies dépensées par l’ensemble cycliste et moteur, puis on les compare à l’énergie mécanique fournie à la roue, $P \times \Delta t$.

  $E_{pp} = 90 \times 9,81 \times 150 = 132\,435$ J $\approx 36,8$ Wh. Contre les frottements : $15 \times 3\,000 = 45\,000$ J $= 12,5$ Wh. Somme : $36,8 + 12,5 = 49,3$ Wh.

  Énergie fournie à la roue : $246 \times 0,2 \approx 49,2$ Wh. Aux arrondis près, les deux résultats sont égaux : l’énergie fournie à la roue sert pour environ les trois quarts à monter (énergie potentielle) et pour le reste à vaincre les frottements.

  > **6. Démarche.** On divise l’énergie stockée dans la batterie par l’énergie consommée par montée.

  $E = 36 \times 14 = 504$ Wh, donc $\dfrac{504}{40,4} \approx 12,5$ : la batterie permet $12$ montées complètes.

  > **7. Démarche.** On recalcule la puissance à la roue à $25$ km/h (même force), et l’on compare la part du moteur à la limite réglementaire.

  $v = \dfrac{25}{3,6} \approx 6,94$ m·s⁻¹, donc $P = 59,1 \times 6,94 \approx 410$ W, et le moteur devrait fournir $410 - 100 = 310$ W à la roue. C’est plus que les $250$ W autorisés (et la vitesse de $25$ km/h est justement celle où l’assistance doit s’arrêter) : ce n’est pas possible avec un vélo à assistance électrique, la cycliste devrait fournir elle-même davantage de puissance.

  **À retenir.** En côte, la puissance à fournir sert à gagner de l’énergie potentielle et à vaincre les frottements. On calcule la puissance à la roue ($P = F \times v$), puis on remonte la chaîne avec le rendement global pour trouver ce que fournit la batterie, et l’on raisonne en Wh pour l’énergie.
---
