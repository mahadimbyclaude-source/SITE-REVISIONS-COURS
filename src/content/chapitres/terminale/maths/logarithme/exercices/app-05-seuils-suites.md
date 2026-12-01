---
titre: Trouver un seuil grâce au logarithme
type: application
notion: Seuils et suites géométriques
difficulte: Moyen
ordre: 5

enonce: |
  1. Après une injection, la quantité d’un médicament dans le sang diminue de $5\,\%$ par heure. On note $q_n = 100 \times 0,95^n$ la quantité (en mg) au bout de $n$ heures. Au bout de combien d’heures entières la quantité devient-elle inférieure à $10$ mg ?
  2. Un capital est placé à $3\,\%$ par an, à intérêts composés. Au bout de combien d’années entières aura-t-il au moins doublé ?
  3. Soit $(u_n)$ la suite définie pour tout $n \in \N$ par $u_n = 5 - 3 \times 0,8^n$. Déterminer le plus petit entier $n$ tel que $u_n > 4,9$.

indices:
  - |
    Isole la puissance ($0,95^n$, $1,03^n$ ou $0,8^n$), puis applique $\ln$ aux deux membres et utilise $\ln\left(q^n\right) = n\ln q$.
  - |
    Quand tu divises par $\ln q$, regarde son signe : $\ln 0,95 < 0$ et $\ln 0,8 < 0$, donc il faut changer le sens de l’inégalité. En revanche $\ln 1,03 > 0$.

correction: |
  > **1. Démarche.** On traduit la question par une inéquation sur $n$, on isole la puissance, puis on applique $\ln$ pour faire « descendre » l’exposant $n$. La fonction $\ln$ est strictement croissante, donc elle conserve le sens de l’inégalité.

  On cherche le plus petit entier $n$ tel que $100 \times 0,95^n < 10$, c’est-à-dire $0,95^n < 0,1$ :

  $$
  0,95^n < 0,1 \iff n\ln 0,95 < \ln 0,1 \iff n > \frac{\ln 0,1}{\ln 0,95}.
  $$

  On a changé le sens car $\ln 0,95 < 0$ (puisque $0,95 < 1$). Or $\dfrac{\ln 0,1}{\ln 0,95} \approx 44,9$. Le plus petit entier qui convient est $n = 45$ : la quantité passe sous $10$ mg au bout de $45$ heures.

  > **2. Démarche.** On modélise d’abord la situation par une suite géométrique : augmenter de $3\,\%$, c’est multiplier par $1,03$. Puis on résout l’inéquation « le capital a doublé ».

  Si $C_0$ est le capital de départ, le capital au bout de $n$ années est $C_n = C_0 \times 1,03^n$. Il a au moins doublé si $C_n \geq 2C_0$, c’est-à-dire $1,03^n \geq 2$ :

  $$
  1,03^n \geq 2 \iff n\ln 1,03 \geq \ln 2 \iff n \geq \frac{\ln 2}{\ln 1,03},
  $$

  sans changer le sens car $\ln 1,03 > 0$. Or $\dfrac{\ln 2}{\ln 1,03} \approx 23,4$ : il faut $24$ années. On remarque que le résultat ne dépend pas du capital de départ.

  > **3. Démarche.** On isole $0,8^n$ en effectuant les opérations une par une, en surveillant le sens de l’inégalité, puis on applique $\ln$.

  $$
  u_n > 4,9 \iff 5 - 3 \times 0,8^n > 4,9 \iff 3 \times 0,8^n < 0,1 \iff 0,8^n < \frac{1}{30}.
  $$

  On applique $\ln$, puis on divise par $\ln 0,8 < 0$ en changeant le sens :

  $$
  0,8^n < \frac{1}{30} \iff n\ln 0,8 < \ln\left(\frac{1}{30}\right) = -\ln 30 \iff n > \frac{-\ln 30}{\ln 0,8}.
  $$

  Or $\dfrac{-\ln 30}{\ln 0,8} \approx 15,2$. Le plus petit entier est $n = 16$.

  Vérification : $u_{15} \approx 4,894$ et $u_{16} \approx 4,916$.

  **À retenir.** Pour résoudre $q^n < c$ ou $q^n > c$, on applique $\ln$ puis on divise par $\ln q$. Le piège est le signe de $\ln q$ : il est négatif quand $0 < q < 1$, et il faut alors changer le sens de l’inégalité. On peut toujours vérifier avec les termes de part et d’autre du seuil.
---
