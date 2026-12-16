---
titre: Le dioxyde de soufre d’un vin, dosé à rebours
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - dosages
  - oxydo-reduction
ordre: 1
enonce: |
  On ajoute au vin du dioxyde de soufre $\mathrm{SO_2}$ pour le protéger de l’oxydation, mais sa concentration est limitée par la loi : $150$ mg·L⁻¹ au maximum pour un vin rouge. Le vin rouge est trop coloré pour qu’on voie un changement de couleur lors d’un titrage direct ; on réalise donc un **titrage indirect**, dit « en retour ».

  - On prélève $V_0 = 25,0$ mL de vin, auxquels on ajoute $V_1 = 10,0$ mL d’une solution de diiode de concentration $C_1 = 1,00 \times 10^{-2}$ mol·L⁻¹. Le diiode est en excès : il oxyde tout le dioxyde de soufre.
  - On titre ensuite le diiode restant par une solution de thiosulfate de sodium de concentration $C_2 = 1,00 \times 10^{-2}$ mol·L⁻¹, en présence d’empois d’amidon. Le volume versé à l’équivalence est $V_\mathrm{E} = 10,0$ mL.

  Données : couples $\couple{I_2}{I^-}$, $\couple{SO_4^{2-}}{SO_2}$ et $\couple{S_4O_6^{2-}}{S_2O_3^{2-}}$ ; $M(\mathrm{SO_2}) = 64,1$ g·mol⁻¹.

  **Partie A. Les deux réactions**

  1. Établir la demi-équation du couple $\couple{SO_4^{2-}}{SO_2}$, puis écrire l’équation de la réaction entre le diiode et le dioxyde de soufre.
  2. Écrire l’équation de la réaction de titrage du diiode par les ions thiosulfate.

  **Partie B. Le calcul « à rebours »**

  3. Calculer la quantité de diiode introduite, puis la quantité de diiode restante, titrée par le thiosulfate.
  4. En déduire la quantité de dioxyde de soufre présente dans le prélèvement, puis la concentration en masse de $\mathrm{SO_2}$ dans le vin. Le vin respecte-t-il la loi ?
  5. Montrer que la concentration en masse s’écrit, de façon générale,
  $$
  C_m = \frac{M(\mathrm{SO_2})}{V_0} \left(C_1\,V_1 - \frac{C_2\,V_\mathrm{E}}{2}\right).
  $$

  **Partie C. Choisir les quantités**

  6. Si l’on avait ajouté seulement $V_1 = 5,0$ mL de solution de diiode, qu’aurait-on observé lors du titrage ? Pourquoi le résultat aurait-il été inexploitable ?
  7. Un vin blanc, peu coloré, contient $200$ mg·L⁻¹ de $\mathrm{SO_2}$. On utilise le même protocole. Quel volume $V_\mathrm{E}$ trouverait-on ? Le protocole convient-il encore ? Proposer une modification.
  8. La burette est graduée tous les $0,1$ mL et l’on estime l’incertitude sur $V_\mathrm{E}$ à $0,1$ mL. Quelle incertitude cela entraîne-t-il sur $C_m$ ? Comparer à l’écart entre le résultat de la question 4 et la limite légale.
indices:
  - |
    Piste générale : le diiode introduit se partage en deux : une partie a réagi avec le $\mathrm{SO_2}$, le reste est titré. On calcule donc $n(\mathrm{I_2})_\text{réagi} = n(\mathrm{I_2})_\text{introduit} - n(\mathrm{I_2})_\text{restant}$. Pour le couple $\couple{SO_4^{2-}}{SO_2}$, il faut ajouter de l’eau et des ions $\mathrm{H^+}$.
  - |
    Plus précis : $\mathrm{SO_4^{2-}} + 4\,\mathrm{H^+} + 2\,\mathrm{e^-} = \mathrm{SO_2} + 2\,\mathrm{H_2O}$, et $\mathrm{I_2} + \mathrm{SO_2} + 2\,\mathrm{H_2O} \longrightarrow 2\,\mathrm{I^-} + \mathrm{SO_4^{2-}} + 4\,\mathrm{H^+}$ : $1$ mol de diiode pour $1$ mol de $\mathrm{SO_2}$. Au titrage, $n(\mathrm{I_2})_\text{restant} = \dfrac{C_2\,V_\mathrm{E}}{2}$.
correction: |
  > **1. Démarche.** On ajuste le soufre, puis l’oxygène avec $\mathrm{H_2O}$, l’hydrogène avec $\mathrm{H^+}$ et les charges avec des électrons ; puis on combine avec $\mathrm{I_2} + 2\,\mathrm{e^-} = 2\,\mathrm{I^-}$.

  $$
  \mathrm{SO_4^{2-}} + 4\,\mathrm{H^+} + 2\,\mathrm{e^-} = \mathrm{SO_2} + 2\,\mathrm{H_2O}.
  $$

  Le dioxyde de soufre est oxydé (il cède $2$ électrons), le diiode est réduit (il en capte $2$) :

  $$
  \mathrm{I_2} + \mathrm{SO_2} + 2\,\mathrm{H_2O} \longrightarrow 2\,\mathrm{I^-} + \mathrm{SO_4^{2-}} + 4\,\mathrm{H^+}.
  $$

  > **2. Démarche.** Les ions thiosulfate cèdent $2$ électrons pour $2$ ions ; le diiode en capte $2$.

  $$
  \mathrm{I_2} + 2\,\mathrm{S_2O_3^{2-}} \longrightarrow 2\,\mathrm{I^-} + \mathrm{S_4O_6^{2-}}.
  $$

  > **3. Démarche.** $n = C \times V$ pour le diiode introduit ; relation à l’équivalence $\dfrac{n(\mathrm{I_2})}{1} = \dfrac{C_2\,V_\mathrm{E}}{2}$ pour le diiode restant.

  $n(\mathrm{I_2})_\text{introduit} = C_1\,V_1 = 1,00 \times 10^{-2} \times 10,0 \times 10^{-3} = 1,00 \times 10^{-4}$ mol.

  $n(\mathrm{I_2})_\text{restant} = \dfrac{C_2\,V_\mathrm{E}}{2} = \dfrac{1,00 \times 10^{-2} \times 10,0 \times 10^{-3}}{2} = 5,00 \times 10^{-5}$ mol.

  > **4. Démarche.** Le diiode qui a réagi avec le $\mathrm{SO_2}$ est la différence ; d’après l’équation de la question 1, il est égal à $n(\mathrm{SO_2})$.

  $n(\mathrm{SO_2}) = n(\mathrm{I_2})_\text{réagi} = 1,00 \times 10^{-4} - 5,00 \times 10^{-5} = 5,00 \times 10^{-5}$ mol.

  $$
  C = \frac{5,00 \times 10^{-5}}{25,0 \times 10^{-3}} = 2,00 \times 10^{-3}\ \text{mol·L}^{-1}, \qquad C_m = C \times M = 2,00 \times 10^{-3} \times 64,1 \approx 0,128\ \text{g·L}^{-1} = 128\ \text{mg·L}^{-1}.
  $$

  C’est inférieur à $150$ mg·L⁻¹ : le vin respecte la loi.

  > **5. Démarche.** On refait le calcul littéralement.

  $n(\mathrm{SO_2}) = C_1\,V_1 - \dfrac{C_2\,V_\mathrm{E}}{2}$, puis $C_m = \dfrac{n(\mathrm{SO_2}) \times M(\mathrm{SO_2})}{V_0}$, ce qui donne la formule demandée.

  > **6. Démarche.** On compare la quantité de diiode introduite à celle qui est nécessaire pour oxyder tout le $\mathrm{SO_2}$.

  $5,0$ mL de solution apportent $5,0 \times 10^{-5}$ mol de diiode, exactement ce qu’il faut pour oxyder les $5,00 \times 10^{-5}$ mol de $\mathrm{SO_2}$. Il ne resterait pas de diiode : la solution ne serait pas bleue en présence d’amidon, et l’on trouverait $V_\mathrm{E} = 0$. Pire : avec un peu moins de diiode, ou un vin un peu plus riche en $\mathrm{SO_2}$, on trouverait aussi $V_\mathrm{E} = 0$. Le titrage ne permettrait pas de distinguer ces situations : le diiode doit être en excès.

  > **7. Démarche.** On calcule $n(\mathrm{SO_2})$ dans $25,0$ mL, puis le diiode restant, puis $V_\mathrm{E}$.

  $n(\mathrm{SO_2}) = \dfrac{0,200 \times 25,0 \times 10^{-3}}{64,1} \approx 7,80 \times 10^{-5}$ mol. Il resterait $1,00 \times 10^{-4} - 7,80 \times 10^{-5} = 2,20 \times 10^{-5}$ mol de diiode, d’où $V_\mathrm{E} = \dfrac{2 \times 2,20 \times 10^{-5}}{1,00 \times 10^{-2}} \approx 4,4 \times 10^{-3}$ L $= 4,4$ mL.

  Le protocole fonctionne encore (le diiode reste en excès), mais $V_\mathrm{E}$ est petit, donc la mesure est moins précise. On peut ajouter $V_1 = 20,0$ mL de diiode : il resterait $1,22 \times 10^{-4}$ mol de diiode, et l’on trouverait $V_\mathrm{E} \approx 24$ mL. Pour un vin blanc, peu coloré, on pourrait aussi titrer directement le $\mathrm{SO_2}$ par le diiode.

  > **8. Démarche.** $C_m$ dépend de $V_\mathrm{E}$ par le terme $\dfrac{M\,C_2\,V_\mathrm{E}}{2\,V_0}$ : une variation de $V_\mathrm{E}$ de $0,1$ mL fait varier $C_m$ de ce terme calculé avec $0,1$ mL.

  $$
  \Delta C_m = \frac{64,1 \times 1,00 \times 10^{-2} \times 0,1 \times 10^{-3}}{2 \times 25,0 \times 10^{-3}} \approx 1,3 \times 10^{-3}\ \text{g·L}^{-1} \approx 1,3\ \text{mg·L}^{-1}.
  $$

  L’incertitude, environ $1$ mg·L⁻¹, est bien plus petite que l’écart à la limite ($150 - 128 = 22$ mg·L⁻¹) : la conclusion de la question 4 est sûre.

  **À retenir.** Dans un titrage en retour, on ajoute un réactif en excès connu, puis on titre ce qui en reste : la quantité qui a réagi avec l’espèce à doser est la **différence** entre la quantité introduite et la quantité restante. L’excès doit être réel, et suffisant pour que le volume équivalent soit mesurable avec précision.
---
