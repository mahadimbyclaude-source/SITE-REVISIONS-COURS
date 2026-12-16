---
titre: Conserver un jus de fruits
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - cinetique-chimique
ordre: 2

enonce: |
  La vitamine C d’un jus d’orange se dégrade lentement, selon une loi de vitesse d’ordre $1$. Au réfrigérateur ($4$ °C), son temps de demi-réaction vaut $20$ jours. Un jus fraîchement pressé contient $50$ mg de vitamine C pour $100$ mL.

  On admet la règle approchée suivante : **la constante de vitesse double quand la température augmente de $10$ °C**.

  **Partie A. Au réfrigérateur**

  1. Calculer la constante de vitesse $k_4$ à $4$ °C, en jour⁻¹.
  2. Quelle masse de vitamine C reste-t-il dans $100$ mL au bout de $7$ jours ?
  3. Au bout de combien de jours le jus a-t-il perdu $25$ % de sa vitamine C ?

  **Partie B. À température ambiante**

  4. Montrer que, à $25$ °C, la constante de vitesse est environ $4,3$ fois plus grande qu’à $4$ °C.
  5. En déduire le temps de demi-réaction à $25$ °C, puis la durée au bout de laquelle $25$ % de la vitamine C est perdue.
  6. Un jus est laissé $2$ jours sur une table à $25$ °C, puis $5$ jours au réfrigérateur. Quelle masse de vitamine C reste-t-il dans $100$ mL ?

  **Partie C. Interprétation**

  7. Expliquer, à l’échelle microscopique, pourquoi la température accélère une transformation. Citer deux autres façons de ralentir la dégradation.

indices:
  - |
    $k = \dfrac{\ln 2}{t_{\frac{1}{2}}}$ ; $m(t) = m_0\,\mathrm{e}^{-kt}$ ; perdre $25$ % : $\mathrm{e}^{-kt} = 0,75$.
  - |
    De $4$ à $25$ °C, la température augmente de $21$ °C : $k$ est multiplié par $2^{2,1}$. Question 6 : appliquer successivement les deux décroissances.

correction: |
  > **1. Démarche.** $k_4 = \dfrac{\ln 2}{20}$.

  $k_4 \approx 3,5 \times 10^{-2}$ jour⁻¹.

  > **2. Démarche.** $m = 50\,\mathrm{e}^{-k_4 \times 7}$.

  $m \approx 50 \times \mathrm{e}^{-0,243} \approx 39$ mg.

  > **3. Démarche.** $t = \dfrac{\ln\left(\frac{1}{0,75}\right)}{k_4}$.

  $t = \dfrac{0,288}{0,0347} \approx 8,3$ jours.

  > **4. Démarche.** Facteur $2^{\frac{21}{10}}$.

  $2^{2,1} \approx 4,3$.

  > **5. Démarche.** $t_{\frac{1}{2}}$ et la durée sont divisés par $4,3$.

  $t_{\frac{1}{2}} \approx \dfrac{20}{4,3} \approx 4,7$ jours ; $25$ % de perte en $\dfrac{8,3}{4,3} \approx 1,9$ jour.

  > **6. Démarche.** $m = 50\,\mathrm{e}^{-k_{25} \times 2}\,\mathrm{e}^{-k_4 \times 5}$, avec $k_{25} \approx 0,149$ jour⁻¹.

  $m \approx 50 \times \mathrm{e}^{-0,297} \times \mathrm{e}^{-0,173} \approx 50 \times 0,743 \times 0,841 \approx 31$ mg. Les deux jours à température ambiante ont coûté plus que les cinq jours au froid.

  > **7. Démarche.** Chocs entre entités.

  À température plus élevée, les entités se déplacent plus vite : les chocs sont plus fréquents et plus énergétiques, donc plus souvent efficaces. Pour ralentir la dégradation : conserver à l’abri de la lumière et de l’air (le dioxygène est un réactif), dans un récipient bien fermé, voire congeler.

  **À retenir.** La température est un facteur cinétique majeur : quelques degrés de plus suffisent à multiplier la vitesse d’une dégradation.
---
