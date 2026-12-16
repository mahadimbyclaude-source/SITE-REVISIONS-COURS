---
titre: Dater un foyer préhistorique
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - transformations-nucleaires
ordre: 2

enonce: |
  Dans une grotte ornée, on a retrouvé des charbons de bois d’un ancien foyer. Un compteur mesure, pour $1,0$ g de carbone de ces charbons, $1\,800$ désintégrations en $1\,000$ minutes. Pour $1,0$ g de carbone d’un bois actuel, on compte en moyenne $13,6$ désintégrations par minute. Demi-vie du carbone 14 : $5\,730$ ans.

  **Partie A. Le carbone 14**

  1. Le carbone 14 est produit dans la haute atmosphère par l’action de neutrons sur l’azote 14 : ${}^{14}_{\ 7}\mathrm{N} + {}^{1}_{0}\mathrm{n} \longrightarrow {}^{14}_{\ 6}\mathrm{C} + \mathrm{X}$. Identifier $\mathrm{X}$.
  2. Écrire l’équation de désintégration $\beta^-$ du carbone 14.

  **Partie B. La datation**

  3. Calculer l’activité, en désintégrations par minute, du carbone des charbons.
  4. Calculer l’âge du foyer.
  5. Le nombre de désintégrations comptées est aléatoire : l’incertitude-type sur un comptage de $n$ événements vaut $\sqrt{n}$. Calculer l’incertitude sur l’activité mesurée, puis encadrer l’âge du foyer.
  6. Pourquoi a-t-on compté pendant $1\,000$ minutes plutôt que pendant $10$ minutes ?

  **Partie C. Les limites**

  7. La production de carbone 14 dans l’atmosphère a légèrement varié au cours du temps. Quelle hypothèse de la méthode est alors remise en cause ? Comment les scientifiques corrigent-ils ce biais ?

indices:
  - |
    Conservation de $A$ et de $Z$ ; ${}^{1}_{1}\mathrm{p}$ est un proton.
  - |
    $t = \dfrac{t_{\frac{1}{2}}}{\ln 2}\ln\dfrac{A_0}{A}$ ; incertitude relative d’un comptage : $\dfrac{\sqrt{n}}{n}$.

correction: |
  > **1. Démarche.** $A$ : $14 + 1 = 14 + A_X$ ; $Z$ : $7 + 0 = 6 + Z_X$.

  $\mathrm{X} = {}^{1}_{1}\mathrm{p}$ : un proton.

  > **2. Démarche.** $Z$ augmente de $1$.

  ${}^{14}_{\ 6}\mathrm{C} \longrightarrow {}^{14}_{\ 7}\mathrm{N} + {}^{\ 0}_{-1}\mathrm{e}$.

  > **3. Démarche.** Nombre de désintégrations divisé par la durée.

  $A = \dfrac{1\,800}{1\,000} = 1,80$ désintégration par minute (et par gramme).

  > **4. Démarche.** $t = \dfrac{5\,730}{\ln 2}\ln\dfrac{13,6}{1,80}$.

  $t \approx 8\,267 \times \ln 7,56 \approx 8\,267 \times 2,02 \approx 1,67 \times 10^{4}$ ans, soit environ $16\,700$ ans.

  > **5. Démarche.** $u(n) = \sqrt{1\,800} \approx 42$, donc $u(A) \approx 0,042$ min⁻¹.

  $A = (1,80 \pm 0,04)$ min⁻¹. Avec $A = 1,84$ : $t \approx 16\,500$ ans ; avec $A = 1,76$ : $t \approx 16\,900$ ans. Le foyer a donc entre $16\,500$ et $16\,900$ ans environ.

  > **6. Démarche.** Incertitude relative $\dfrac{1}{\sqrt{n}}$.

  En $10$ minutes, on n’aurait compté qu’environ $18$ désintégrations, avec une incertitude relative de $\dfrac{1}{\sqrt{18}} \approx 24$ % : la datation serait très imprécise. Compter longtemps réduit l’incertitude relative.

  > **7. Démarche.** On relit les hypothèses.

  On suppose que l’activité initiale $A_0$ était la même qu’aujourd’hui. Les scientifiques « calibrent » la méthode grâce à des échantillons d’âge connu par ailleurs (cernes des arbres, coraux, sédiments) : des courbes de correction convertissent l’âge brut en âge réel.

  **À retenir.** Une datation repose sur la mesure d’une activité, entachée d’une incertitude statistique qui diminue quand on compte plus longtemps, et sur l’hypothèse d’une activité initiale connue.
---
