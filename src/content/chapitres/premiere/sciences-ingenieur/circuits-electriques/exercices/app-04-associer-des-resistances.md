---
titre: Associer des résistances
type: application
notion: Associations de résistances
difficulte: Moyen
ordre: 4

enonce: |
  1. Calculer la résistance équivalente à des résistances de $100$ Ω et $220$ Ω, d’abord en série, puis en parallèle.
  2. Calculer la résistance équivalente à trois résistances de $1,0$ kΩ en parallèle.
  3. On ne dispose que de résistances de $100$ Ω. Comment en associer trois pour obtenir $150$ Ω ? Et pour obtenir $300$ Ω ? Et $33$ Ω environ ?
  4. Vérifier, sur l’association en parallèle de la question 1, que la résistance équivalente est plus petite que chacune des résistances.

indices:
  - |
    En série : on additionne. En parallèle : on additionne les inverses, $\dfrac{1}{R_\text{éq}} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots$
  - |
    Deux résistances égales $R$ en parallèle valent $\dfrac{R}{2}$ ; $n$ résistances égales en parallèle valent $\dfrac{R}{n}$.

correction: |
  > **1. Démarche.** Série : somme ; parallèle : produit sur somme pour deux résistances.

  Série : $100 + 220 = 320$ Ω. Parallèle : $\dfrac{100 \times 220}{100 + 220} = \dfrac{22\,000}{320} \approx 68,8$ Ω.

  > **2. Démarche.** On additionne les inverses.

  $\dfrac{1}{R_\text{éq}} = \dfrac{3}{1\,000}$, donc $R_\text{éq} \approx 333$ Ω.

  > **3. Démarche.** On combine série et parallèle.

  - $150$ Ω : deux résistances en parallèle ($50$ Ω), en série avec la troisième : $50 + 100 = 150$ Ω.
  - $300$ Ω : les trois en série.
  - $33$ Ω : les trois en parallèle, $\dfrac{100}{3} \approx 33$ Ω.

  > **4. Démarche.** On compare.

  $68,8$ Ω est plus petit que $100$ Ω et que $220$ Ω : en ajoutant une branche en parallèle, on ouvre un chemin de plus au courant, ce qui diminue la résistance.

  **À retenir.** En série, la résistance équivalente est la somme ; en parallèle, c’est l’inverse de la somme des inverses, plus petite que la plus petite des résistances.
---
