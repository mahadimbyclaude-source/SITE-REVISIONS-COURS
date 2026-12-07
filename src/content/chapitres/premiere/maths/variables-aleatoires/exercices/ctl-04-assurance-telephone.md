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

  $P(R = 0) = 1 - 0,02 - 0,1 = 0,88$.

  | $r_i$ | $600$ | $150$ | $0$ |
  | --- | --- | --- | --- |
  | $P(R = r_i)$ | $0,02$ | $0,1$ | $0,88$ |

  $E(R) = 600 \times 0,02 + 150 \times 0,1 + 0 \times 0,88 = 12 + 15 = 27$. Sur un grand nombre de contrats, l’assureur rembourse en moyenne $27$ € par contrat et par an.

  > **2. Démarche.** $B = -R + p$ est une fonction affine de $R$ : $E(B) = -E(R) + p$.

  $E(B) = p - 27$.

  > **3. Démarche.** On traduit la condition par une inéquation d’inconnue $p$.

  $$
  p - 27 \geq 0,2p \iff 0,8p \geq 27 \iff p \geq \frac{27}{0,8} = 33,75.
  $$

  La prime minimale est de $33,75$ €.

  > **4. Démarche.** Formule de König-Huygens pour $R$ ; comme $B = -R + p$, l’écart-type est multiplié par $|-1| = 1$.

  $E\left(R^2\right) = 360\,000 \times 0,02 + 22\,500 \times 0,1 = 7\,200 + 2\,250 = 9\,450$, donc $V(R) = 9\,450 - 27^2 = 9\,450 - 729 = 8\,721$ et $\sigma(R) = \sqrt{8\,721} \approx 93$ €.

  $\sigma(B) = \sigma(R) \approx 93$ € : sur un seul contrat, le bénéfice est très incertain (l’assureur gagne la prime la plupart du temps, mais peut perdre plusieurs centaines d’euros).

  > **5. Démarche.** On calcule l’écart $\dfrac{2\sigma}{\sqrt{n}}$ entre la moyenne d’un échantillon et l’espérance, avec $n = 10\,000$ contrats.

  $\dfrac{2 \times 93}{\sqrt{10\,000}} = \dfrac{186}{100} \approx 1,86$ €. Le remboursement moyen sur les $10\,000$ contrats sera, sauf malchance rare, entre $27 - 1,86$ et $27 + 1,86$ €, soit environ entre $25$ et $29$ € par contrat. Avec beaucoup de clients, la moyenne des remboursements est très proche de l’espérance : l’assureur peut prévoir ses dépenses, alors qu’un seul contrat est très risqué.

  > **6. Démarche.** $\{K\,;\,\overline{K}\}$ est une partition : la formule des probabilités totales donne une équation dont l’inconnue est $x = P_{\overline{K}}(C)$.

  $$
  P(C) = P(K)\,P_K(C) + P(\overline{K})\,P_{\overline{K}}(C) \iff 0,1 = 0,4 \times 0,04 + 0,6\,x \iff 0,6\,x = 0,084 \iff x = 0,14.
  $$

  > **7. Démarche.** Pour chaque groupe, la loi de $R$ change seulement par la probabilité de casse ; on recalcule l’espérance.

  - Avec coque : $600 \times 0,02 + 150 \times 0,04 = 12 + 6 = 18$ €.
  - Sans coque : $600 \times 0,02 + 150 \times 0,14 = 12 + 21 = 33$ €.

  Cohérence : la moyenne pondérée par les proportions de clients vaut $0,4 \times 18 + 0,6 \times 33 = 7,2 + 19,8 = 27$ €, l’espérance trouvée à la question 1.

  > **8. Démarche.** On multiplie chaque remboursement moyen par $1,25$.

  Prime avec coque : $1,25 \times 18 = 22,50$ €. Prime sans coque : $1,25 \times 33 = 41,25$ €.

  **À retenir.** L’espérance du remboursement fixe le « juste prix » d’une assurance, et l’écart-type mesure le risque d’un contrat. Ce risque se dilue quand le nombre de contrats augmente, car la moyenne d’un grand échantillon est proche de l’espérance.
---
