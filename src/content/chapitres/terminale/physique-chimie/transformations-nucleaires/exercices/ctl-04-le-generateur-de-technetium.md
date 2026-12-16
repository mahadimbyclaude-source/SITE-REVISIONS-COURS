---
titre: Le générateur de technétium
type: controle
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - transformations-nucleaires
  - Équations différentielles (maths)
ordre: 4

enonce: |
  Les hôpitaux produisent le technétium 99m (noté $\mathrm{Tc}$, demi-vie $6,0$ h) dans un « générateur » qui contient du molybdène 99 (noté $\mathrm{Mo}$, demi-vie $66$ h). Le molybdène 99 se désintègre en technétium 99m, qui se désintègre à son tour. On note $\lambda_1$ et $\lambda_2$ les constantes radioactives du molybdène et du technétium, $N_1(t)$ et $N_2(t)$ leurs nombres de noyaux. À $t = 0$, le générateur contient $N_1(0) = N_0$ et $N_2(0) = 0$.

  **Partie A. Les équations**

  1. Calculer $\lambda_1$ et $\lambda_2$ en h⁻¹.
  2. Justifier que $\dfrac{\mathrm{d}N_1}{\mathrm{d}t} = -\lambda_1 N_1$ et $\dfrac{\mathrm{d}N_2}{\mathrm{d}t} = \lambda_1 N_1 - \lambda_2 N_2$.
  3. Vérifier que $N_2(t) = \dfrac{\lambda_1 N_0}{\lambda_2 - \lambda_1}\left(\mathrm{e}^{-\lambda_1 t} - \mathrm{e}^{-\lambda_2 t}\right)$ est solution, avec $N_2(0) = 0$.

  **Partie B. Le meilleur moment**

  4. Montrer que $N_2$ est maximal à la date $t_m = \dfrac{\ln\left(\frac{\lambda_2}{\lambda_1}\right)}{\lambda_2 - \lambda_1}$ et calculer $t_m$.
  5. Montrer qu’à cette date, les activités du molybdène et du technétium sont égales.
  6. L’activité initiale du molybdène vaut $1,0 \times 10^{10}$ Bq. Calculer l’activité du technétium disponible à $t_m$.

  **Partie C. Le régime d’équilibre**

  7. Pour $t$ grand devant $t_m$, montrer que le rapport des activités $\dfrac{A_2}{A_1}$ tend vers $\dfrac{\lambda_2}{\lambda_2 - \lambda_1}$. Le calculer et interpréter.
  8. Le générateur est livré chaque semaine. Pourquoi ne pas utiliser directement du technétium, et pourquoi le molybdène 99 est-il un bon choix ?

indices:
  - |
    Le technétium est produit au rythme des désintégrations du molybdène ($\lambda_1 N_1$) et disparaît au rythme de ses propres désintégrations ($\lambda_2 N_2$). Pour la question 4, annuler la dérivée de $N_2$.
  - |
    $A_1 = \lambda_1 N_1$ et $A_2 = \lambda_2 N_2$ ; à $t_m$, $\dfrac{\mathrm{d}N_2}{\mathrm{d}t} = 0$.

correction: |
  > **1. Démarche.** $\lambda = \dfrac{\ln 2}{t_{\frac{1}{2}}}$.

  $\lambda_1 = \dfrac{0,693}{66} \approx 1,05 \times 10^{-2}$ h⁻¹ ; $\lambda_2 = \dfrac{0,693}{6,0} \approx 0,116$ h⁻¹.

  > **2. Démarche.** Bilan des noyaux pendant $\mathrm{d}t$.

  Le molybdène ne fait que disparaître ($\lambda_1 N_1\,\mathrm{d}t$ désintégrations). Le technétium gagne $\lambda_1 N_1\,\mathrm{d}t$ noyaux (formés par le molybdène) et en perd $\lambda_2 N_2\,\mathrm{d}t$.

  > **3. Démarche.** On dérive et on remplace.

  $N_2' = \dfrac{\lambda_1 N_0}{\lambda_2 - \lambda_1}\left(-\lambda_1\,\mathrm{e}^{-\lambda_1 t} + \lambda_2\,\mathrm{e}^{-\lambda_2 t}\right)$. Or $\lambda_1 N_1 - \lambda_2 N_2 = \lambda_1 N_0\,\mathrm{e}^{-\lambda_1 t} - \dfrac{\lambda_2 \lambda_1 N_0}{\lambda_2 - \lambda_1}\left(\mathrm{e}^{-\lambda_1 t} - \mathrm{e}^{-\lambda_2 t}\right) = \dfrac{\lambda_1 N_0}{\lambda_2 - \lambda_1}\left(-\lambda_1\,\mathrm{e}^{-\lambda_1 t} + \lambda_2\,\mathrm{e}^{-\lambda_2 t}\right)$ : c’est égal. Et $N_2(0) = 0$.

  > **4. Démarche.** $N_2' = 0$ : $\lambda_1\,\mathrm{e}^{-\lambda_1 t} = \lambda_2\,\mathrm{e}^{-\lambda_2 t}$.

  $\mathrm{e}^{(\lambda_2 - \lambda_1) t} = \dfrac{\lambda_2}{\lambda_1}$, d’où $t_m = \dfrac{\ln\left(\frac{\lambda_2}{\lambda_1}\right)}{\lambda_2 - \lambda_1} \approx \dfrac{\ln 11}{0,105} \approx 23$ h. ($N_2'$ est positive avant, négative après : c’est un maximum.)

  > **5. Démarche.** $N_2'(t_m) = 0$ donne $\lambda_1 N_1 = \lambda_2 N_2$.

  C’est exactement $A_1 = A_2$.

  > **6. Démarche.** $A_2(t_m) = A_1(t_m) = A_1(0)\,\mathrm{e}^{-\lambda_1 t_m}$.

  $A_2 \approx 1,0 \times 10^{10} \times \mathrm{e}^{-0,0105 \times 22,8} \approx 7,9 \times 10^{9}$ Bq.

  > **7. Démarche.** Pour $t$ grand, $\mathrm{e}^{-\lambda_2 t} \ll \mathrm{e}^{-\lambda_1 t}$.

  $A_2 \approx \dfrac{\lambda_2 \lambda_1 N_0}{\lambda_2 - \lambda_1}\,\mathrm{e}^{-\lambda_1 t} = \dfrac{\lambda_2}{\lambda_2 - \lambda_1}\,A_1$, et $\dfrac{\lambda_2}{\lambda_2 - \lambda_1} = \dfrac{\frac{1}{6}}{\frac{1}{6} - \frac{1}{66}} = 1,1$. Le technétium décroît alors au rythme du molybdène : on parle d’équilibre de régime ; son activité reste $10$ % au-dessus de celle de son père.

  > **8. Démarche.** On compare les demi-vies au délai de livraison.

  En une semaine ($168$ h, $28$ demi-vies), le technétium aurait pratiquement disparu pendant le transport. Le molybdène, de demi-vie $66$ h, en fournit en continu pendant plusieurs jours : on « trait » le générateur chaque jour pour récupérer le technétium formé.

  **À retenir.** Pour une filiation radioactive, le nombre de noyaux fils obéit à une équation différentielle couplée ; si le père vit plus longtemps que le fils, leurs activités finissent par décroître ensemble.
---
