---
titre: Le bilan radiatif de la Terre
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - thermodynamique
ordre: 2

enonce: |
  La Terre, de rayon $R_T$, reçoit du Soleil une puissance surfacique $\mathcal P_0 = 1\,361$ W·m⁻² (perpendiculairement aux rayons). Son albédo vaut $A = 0,30$. $\sigma = 5,67 \times 10^{-8}$ W·m⁻²·K⁻⁴.

  **Partie A. Sans atmosphère**

  1. Montrer que la puissance solaire interceptée par la Terre vaut $\pi\,R_T^2\,\mathcal P_0$.
  2. La Terre rayonne par toute sa surface, $4\pi\,R_T^2$, comme un corps noir de température $T$. Écrire l’équilibre radiatif et montrer que $\sigma\,T^4 = \dfrac{(1 - A)\,\mathcal P_0}{4}$.
  3. Calculer $T$ et la comparer à la température moyenne réelle, $15$ °C.

  **Partie B. Un modèle d’effet de serre**

  On modélise l’atmosphère par une couche transparente au rayonnement solaire, qui absorbe une fraction $a$ du rayonnement infrarouge émis par le sol. On admet qu’à l’équilibre la température du sol $T_s$ vérifie $T_s^4 = \dfrac{2}{2 - a}\,T^4$, où $T$ est la température trouvée en partie A.

  4. Calculer $T_s$ pour $a = 0$, puis pour $a = 1$.
  5. Quelle valeur de $a$ donne $T_s = 288$ K ?
  6. Expliquer qualitativement pourquoi une augmentation de la concentration en gaz à effet de serre élève la température du sol.

indices:
  - |
    Vue du Soleil, la Terre est un disque de rayon $R_T$.
  - |
    $a = 2\left(1 - \dfrac{T^4}{T_s^4}\right)$.

correction: |
  > **1. Démarche.** Surface apparente.

  Les rayons, parallèles, sont interceptés par le disque de rayon $R_T$ : puissance $\pi\,R_T^2\,\mathcal P_0$.

  > **2. Démarche.** Puissance absorbée $=$ puissance émise.

  $(1 - A)\,\pi\,R_T^2\,\mathcal P_0 = 4\pi\,R_T^2\,\sigma\,T^4$, d’où $\sigma\,T^4 = \dfrac{(1 - A)\,\mathcal P_0}{4}$.

  > **3. Démarche.** $\sigma\,T^4 \approx 238$ W·m⁻².

  $T \approx 255$ K, soit $-18$ °C : bien plus froid que les $15$ °C observés.

  > **4. Démarche.** On remplace.

  $a = 0$ : $T_s = T = 255$ K. $a = 1$ : $T_s = 2^{\frac{1}{4}} \times 255 \approx 303$ K, soit $30$ °C.

  > **5. Démarche.** $a = 2\left(1 - \left(\dfrac{255}{288}\right)^4\right)$.

  $a \approx 0,78$.

  > **6. Démarche.** Rôle de $a$.

  Plus de gaz à effet de serre augmente $a$ : l’atmosphère absorbe davantage le rayonnement infrarouge du sol et en renvoie une partie vers lui. Pour rester à l’équilibre, le sol doit être plus chaud.

  **À retenir.** Un bilan radiatif, puissance absorbée égale à puissance émise, fixe la température d’équilibre d’une planète ; l’effet de serre l’élève.
---
