---
titre: L’assurance d’un téléphone
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - variables-aleatoires
  - probabilites-conditionnelles
ordre: 4

enonce: |
  Une compagnie assure des téléphones pour un an. On admet qu’au cours de l’année, un téléphone assuré subit au plus un sinistre :

  - il est volé avec la probabilité $0,02$ ; l’assureur rembourse alors $600$ € ;
  - son écran est cassé avec la probabilité $0,1$ ; l’assureur rembourse alors $150$ € ;
  - sinon, l’assureur ne rembourse rien.

  On note $R$ le remboursement (en euros) versé pour un contrat pris au hasard.

  **Partie A. Fixer la prime**

  1. Donner la loi de $R$, puis calculer $E(R)$. Interpréter.
  2. Chaque client paie une prime annuelle de $p$ euros. On note $B = p - R$ le bénéfice de l’assureur sur un contrat. Exprimer $E(B)$ en fonction de $p$.
  3. L’assureur veut que son bénéfice moyen représente au moins $20\,\%$ de la prime. Quelle prime minimale doit-il fixer ?
  4. Calculer $V(R)$ et $\sigma(R)$, arrondi à l’euro. En déduire $\sigma(B)$.
  5. L’assureur a $10\,000$ clients. Calculer $\dfrac{2\sigma(R)}{\sqrt{10\,000}}$. Pourquoi est-il rassurant, pour l’assureur, d’avoir beaucoup de clients ?

  **Partie B. Tenir compte de la coque**

  On sait que $40\,\%$ des clients protègent leur téléphone par une coque. Pour un téléphone avec coque, la probabilité de casse de l’écran n’est que de $0,04$. La probabilité de vol, elle, vaut $0,02$ dans tous les cas.

  6. On choisit un client au hasard et l’on note $K$ « il a une coque » et $C$ « son écran est cassé ». Montrer que $P_{\overline{K}}(C) = 0,14$.
  7. Calculer l’espérance du remboursement pour un client avec coque, puis pour un client sans coque. Vérifier la cohérence avec la question 1.
  8. L’assureur décide de fixer chaque prime à $125\,\%$ du remboursement moyen correspondant. Calculer les deux primes.

indices:
  - |
    $R$ prend les valeurs $600$, $150$ et $0$, avec les probabilités $0,02$, $0,1$ et $0,88$. $E(B) = p - E(R)$ (transformation affine, avec $a = -1$), et $\sigma(B) = |-1| \times \sigma(R)$.
  - |
    Question 6 : formule des probabilités totales, $P(C) = P(K)\,P_K(C) + P(\overline{K})\,P_{\overline{K}}(C)$, avec $P(C) = 0,1$. Question 7 : refais le calcul de $E(R)$ avec la probabilité de casse propre à chaque groupe.

correction: |
  > **1. Démarche.** Les trois situations (vol, casse, rien) sont incompatibles et couvrent tous les cas : la probabilité de « rien » s’obtient par complément à $1$.

  **Étape 1 : probabilité de ne rien rembourser.**

  $$
  P(R = 0) = 1 - 0{,}02 - 0{,}1 = 0{,}88.
  $$

  **Étape 2 : loi de $R$.**

  | $r_i$ | $600$ | $150$ | $0$ |
  | --- | --- | --- | --- |
  | $P(R = r_i)$ | $0{,}02$ | $0{,}1$ | $0{,}88$ |

  **Étape 3 : espérance.**

  $$
  \begin{aligned}
  E(R) &= 600 \times 0{,}02 + 150 \times 0{,}1 + 0 \times 0{,}88 \\
  &= 12 + 15 + 0 \\
  &= 27.
  \end{aligned}
  $$

  **Conclusion.** $E(R) = 27$ : sur un grand nombre de contrats, l’assureur rembourse en moyenne $27$ € par contrat et par an.

  > **2. Démarche.** $B = -R + p$ est une fonction affine de $R$ : $E(B) = -E(R) + p$.

  On applique la formule $E(aR + b) = a\,E(R) + b$ avec $a = -1$ et $b = p$ :

  $$
  \begin{aligned}
  E(B) &= -E(R) + p \\
  &= p - 27.
  \end{aligned}
  $$

  **Conclusion.** $E(B) = p - 27$ : le bénéfice moyen est la prime moins le remboursement moyen.

  > **3. Démarche.** On traduit la condition par une inéquation d’inconnue $p$.

  « Le bénéfice moyen représente au moins $20\,\%$ de la prime » se traduit par $E(B) \geq 0{,}2p$ :

  $$
  \begin{aligned}
  p - 27 \geq 0{,}2p &\iff p - 0{,}2p \geq 27 \\
  &\iff 0{,}8p \geq 27 \\
  &\iff p \geq \frac{27}{0{,}8} \\
  &\iff p \geq 33{,}75.
  \end{aligned}
  $$

  On a divisé par $0{,}8$, qui est positif : le sens de l’inégalité ne change pas.

  **Conclusion.** La prime minimale est de $33{,}75$ € par an.

  *Vérification :* le bénéfice moyen vaut alors $33{,}75 - 27 = 6{,}75$ €, et $0{,}2 \times 33{,}75 = 6{,}75$ €.

  > **4. Démarche.** Formule de König-Huygens pour $R$ ; comme $B = -R + p$, l’écart-type est multiplié par $|-1| = 1$.

  **Étape 1 : espérance de $R^2$.** On a $600^2 = 360\,000$ et $150^2 = 22\,500$ :

  $$
  \begin{aligned}
  E\left(R^2\right) &= 360\,000 \times 0{,}02 + 22\,500 \times 0{,}1 \\
  &= 7\,200 + 2\,250 \\
  &= 9\,450.
  \end{aligned}
  $$

  **Étape 2 : variance et écart-type de $R$.**

  $$
  \begin{aligned}
  V(R) &= E\left(R^2\right) - \left(E(R)\right)^2 \\
  &= 9\,450 - 27^2 \\
  &= 9\,450 - 729 \\
  &= 8\,721,
  \end{aligned}
  $$

  $$
  \sigma(R) = \sqrt{8\,721} \approx 93.
  $$

  **Étape 3 : écart-type de $B$.** Comme $B = -R + p$ :

  $$
  \sigma(B) = |-1| \times \sigma(R) = \sigma(R) \approx 93.
  $$

  **Conclusion.** $V(R) = 8\,721$ et $\sigma(R) = \sigma(B) \approx 93$ €. Sur un seul contrat, le bénéfice est donc très incertain : l’assureur garde la prime la plupart du temps, mais il peut perdre plusieurs centaines d’euros.

  > **5. Démarche.** On calcule l’écart $\dfrac{2\sigma}{\sqrt{n}}$ entre la moyenne d’un échantillon et l’espérance, avec $n = 10\,000$ contrats.

  **Étape 1 : calcul.**

  $$
  \frac{2\sigma(R)}{\sqrt{10\,000}} \approx \frac{2 \times 93}{100} = 1{,}86.
  $$

  **Étape 2 : interprétation.** Les $10\,000$ contrats forment un échantillon de taille $n = 10\,000$. Dans environ $95\,\%$ des cas, le remboursement moyen par contrat est à moins de $1{,}86$ € de l’espérance : il est compris entre $27 - 1{,}86 = 25{,}14$ € et $27 + 1{,}86 = 28{,}86$ €.

  **Conclusion.** Un contrat isolé est très risqué (écart-type de $93$ €), mais la **moyenne** des remboursements sur $10\,000$ contrats est presque certaine, à $2$ € près. Avec beaucoup de clients, l’assureur peut prévoir ses dépenses.

  > **6. Démarche.** $\{K\,;\,\overline{K}\}$ est une partition : la formule des probabilités totales donne une équation dont l’inconnue est $x = P_{\overline{K}}(C)$.

  **Étape 1 : données.** $P(K) = 0{,}4$, donc $P(\overline{K}) = 0{,}6$ ; $P_K(C) = 0{,}04$ et, d’après l’énoncé, $P(C) = 0{,}1$. On note $x = P_{\overline{K}}(C)$.

  **Étape 2 : équation.** D’après la formule des probabilités totales :

  $$
  P(C) = P(K) \times P_K(C) + P(\overline{K}) \times P_{\overline{K}}(C).
  $$

  En remplaçant par les valeurs connues :

  $$
  \begin{aligned}
  & 0{,}1 = 0{,}4 \times 0{,}04 + 0{,}6x \\
  \iff\ & 0{,}1 = 0{,}016 + 0{,}6x \\
  \iff\ & 0{,}6x = 0{,}084 \\
  \iff\ & x = \frac{0{,}084}{0{,}6} \\
  \iff\ & x = 0{,}14.
  \end{aligned}
  $$

  **Conclusion.** $P_{\overline{K}}(C) = 0{,}14$ : sans coque, l’écran a $14\,\%$ de risque d’être cassé dans l’année.

  > **7. Démarche.** Pour chaque groupe, la loi de $R$ change seulement par la probabilité de casse ; on recalcule l’espérance.

  **Étape 1 : client avec coque.** La probabilité de vol est $0{,}02$ et celle de casse est $0{,}04$ :

  $$
  \begin{aligned}
  600 \times 0{,}02 + 150 \times 0{,}04 &= 12 + 6 \\
  &= 18.
  \end{aligned}
  $$

  **Étape 2 : client sans coque.** La probabilité de vol est $0{,}02$ et celle de casse est $0{,}14$ :

  $$
  \begin{aligned}
  600 \times 0{,}02 + 150 \times 0{,}14 &= 12 + 21 \\
  &= 33.
  \end{aligned}
  $$

  **Étape 3 : cohérence.** $40\,\%$ des clients ont une coque et $60\,\%$ n’en ont pas. La moyenne pondérée par ces proportions vaut

  $$
  \begin{aligned}
  0{,}4 \times 18 + 0{,}6 \times 33 &= 7{,}2 + 19{,}8 \\
  &= 27.
  \end{aligned}
  $$

  **Conclusion.** Le remboursement moyen est de $18$ € avec une coque et de $33$ € sans coque. On retrouve bien, au total, l’espérance de $27$ € de la question 1.

  > **8. Démarche.** On multiplie chaque remboursement moyen par $1{,}25$.

  Prendre $125\,\%$ d’un montant, c’est le multiplier par $1{,}25$.

  - Avec coque : $1{,}25 \times 18 = 22{,}5$.
  - Sans coque : $1{,}25 \times 33 = 41{,}25$.

  **Conclusion.** La prime est de $22{,}50$ € pour un client avec coque et de $41{,}25$ € pour un client sans coque.

  **À retenir.** L’espérance du remboursement fixe le « juste prix » d’une assurance, et l’écart-type mesure le risque d’un contrat. Ce risque se dilue quand le nombre de contrats augmente, car la moyenne d’un grand échantillon est proche de l’espérance.
---
