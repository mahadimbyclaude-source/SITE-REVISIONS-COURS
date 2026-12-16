---
titre: L’oxydation des ions iodure
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - cinetique-chimique
  - methodes-physiques-d-analyse
ordre: 3

enonce: |
  On mélange une solution d’iodure de potassium (en large excès) et une solution de peroxodisulfate de sodium : $\mathrm{S_2O_8^{2-} + 2\,I^- \longrightarrow 2\,SO_4^{2-} + I_2}$. Dans le mélange, $[\mathrm{S_2O_8^{2-}}]_0 = 5,0 \times 10^{-3}$ mol·L⁻¹. Le diiode, seule espèce colorée, est suivi par spectrophotométrie : $A = 250 \times [\mathrm{I_2}]$.

  | $t$ (min) | $0$ | $5$ | $10$ | $20$ | $30$ | $60$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $A$ | $0$ | $0,41$ | $0,69$ | $1,00$ | $1,14$ | $1,24$ |

  **Partie A. Le suivi**

  1. Montrer que $[\mathrm{S_2O_8^{2-}}](t) = [\mathrm{S_2O_8^{2-}}]_0 - \dfrac{A(t)}{250}$.
  2. Calculer $[\mathrm{S_2O_8^{2-}}]$ à chaque date.

  **Partie B. L’ordre de la réaction**

  3. Calculer $\ln\dfrac{[\mathrm{S_2O_8^{2-}}]}{[\mathrm{S_2O_8^{2-}}]_0}$ à $5$, $10$, $20$ et $30$ min. Que peut-on conclure ?
  4. Déterminer la constante de vitesse et le temps de demi-réaction.
  5. Calculer la vitesse volumique initiale d’apparition du diiode.

  **Partie C. La catalyse**

  On recommence en ajoutant quelques gouttes d’une solution d’ions fer(II). Le mécanisme devient :
  - (1) $\mathrm{S_2O_8^{2-} + 2\,Fe^{2+} \longrightarrow 2\,SO_4^{2-} + 2\,Fe^{3+}}$ ;
  - (2) $\mathrm{2\,Fe^{3+} + 2\,I^- \longrightarrow 2\,Fe^{2+} + I_2}$.

  6. Vérifier que l’on retrouve la même équation bilan. Quel est le rôle des ions fer(II) ?
  7. L’absorbance finale est-elle modifiée ? Dessiner l’allure des deux courbes $A(t)$ sur un même graphique.

indices:
  - |
    $n(\mathrm{I_2})$ formé $= n(\mathrm{S_2O_8^{2-}})$ consommé.
  - |
    Pour une loi d’ordre $1$, $\ln\dfrac{[\mathrm{R}]}{[\mathrm{R}]_0} = -k\,t$.

correction: |
  > **1. Démarche.** Tableau d’avancement en concentrations.

  À chaque instant, $[\mathrm{I_2}] = x$ (avancement volumique) et $[\mathrm{S_2O_8^{2-}}] = [\mathrm{S_2O_8^{2-}}]_0 - x$, avec $x = \dfrac{A}{250}$.

  > **2. Démarche.** On calcule (en mmol·L⁻¹).

  $5,0$ ; $3,36$ ; $2,24$ ; $1,00$ ; $0,44$ ; $0,04$.

  > **3. Démarche.** On calcule les logarithmes.

  $-0,40$ ; $-0,80$ ; $-1,61$ ; $-2,43$ : ils sont proportionnels au temps ($-0,080$ par minute). La loi de vitesse est d’ordre $1$ par rapport aux ions peroxodisulfate.

  > **4. Démarche.** $k$ est l’opposé de la pente ; $t_{\frac{1}{2}} = \dfrac{\ln 2}{k}$.

  $k \approx 0,080$ min⁻¹ et $t_{\frac{1}{2}} \approx 8,7$ min.

  > **5. Démarche.** $v_0 = k\,[\mathrm{S_2O_8^{2-}}]_0$ (un $\mathrm{I_2}$ par $\mathrm{S_2O_8^{2-}}$).

  $v_0 = 0,080 \times 5,0 \times 10^{-3} = 4,0 \times 10^{-4}$ mol·L⁻¹·min⁻¹.

  > **6. Démarche.** (1) + (2) et simplification.

  On obtient $\mathrm{S_2O_8^{2-} + 2\,I^- \longrightarrow 2\,SO_4^{2-} + I_2}$ : les ions fer(II), consommés en (1) et régénérés en (2), sont des catalyseurs ; les ions fer(III) sont des intermédiaires.

  > **7. Démarche.** Un catalyseur ne change pas l’état final.

  Non : $A_\text{final} = 1,25$ dans les deux cas. La courbe avec catalyseur monte plus vite et atteint plus tôt le même plateau.

  **À retenir.** Le suivi d’une grandeur physique permet de calculer l’avancement, puis de tester une loi d’ordre $1$ par le logarithme ; un catalyseur ouvre un autre chemin, plus rapide, vers le même état final.
---
