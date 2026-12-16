---
titre: Une composition, plusieurs molécules possibles
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - molecules-organiques
  - quantite-de-matiere
  - Suites numériques (spé maths)
ordre: 2
enonce: |
  L’analyse d’une espèce organique donne d’abord sa **composition massique** : le pourcentage en masse de chaque élément. On étudie ici ce que cette composition permet de conclure… et ce qu’elle ne permet pas de conclure.

  Données : $M(\mathrm{H}) = 1,0$ g·mol⁻¹ ; $M(\mathrm{C}) = 12,0$ g·mol⁻¹ ; $M(\mathrm{O}) = 16,0$ g·mol⁻¹. Dans tout l’exercice, les chaînes carbonées sont saturées et sans cycle, et chaque molécule ne contient qu’un seul groupe caractéristique.

  **Partie A. Les formules générales**

  1. Les alcanes ont pour formule $\mathrm{C}_n\mathrm{H}_{2n+2}$. En déduire, en justifiant, la formule générale des alcools, des aldéhydes et cétones, et des acides carboxyliques.
  2. Exprimer, en fonction de $n$, la masse molaire de chacune de ces familles.
  3. Montrer que le pourcentage massique de carbone d’un alcane augmente avec $n$, et qu’il reste toujours inférieur à une valeur limite que l’on déterminera.

  **Partie B. Un acide ou un aldéhyde ?**

  L’analyse d’une espèce X donne : $54,5$ % de carbone, $9,1$ % d’hydrogène et $36,4$ % d’oxygène.

  4. Montrer que la formule brute de X est de la forme $\left(\mathrm{C_2H_4O}\right)_k$.
  5. Montrer que X peut être un aldéhyde (ou une cétone), ou un acide carboxylique, en précisant pour chaque cas la formule brute.
  6. Le spectre infrarouge de X présente une bande fine et forte vers $1\,710$ cm⁻¹ et une bande très large de $2\,500$ à $3\,200$ cm⁻¹. Identifier la famille de X, puis écrire et nommer les molécules possibles.

  **Partie C. Des alcools**

  7. Un alcool contient $50,0$ % d’oxygène en masse. L’identifier.
  8. Un élève annonce avoir analysé un alcool contenant $30,0$ % d’oxygène en masse. Montrer que c’est impossible dans le cadre de l’exercice.
indices:
  - |
    Piste générale : un groupe $\mathrm{{-}OH}$ s’insère dans une liaison $\mathrm{C{-}H}$ sans changer le nombre d’hydrogènes ; une liaison double $\mathrm{C{=}O}$ remplace deux liaisons $\mathrm{C{-}H}$. Pour la composition, on divise chaque pourcentage par la masse molaire de l’élément : on obtient des nombres proportionnels aux nombres d’atomes.
  - |
    Plus précis : alcools $\mathrm{C}_n\mathrm{H}_{2n+2}\mathrm{O}$ ($M = 14n + 18$) ; aldéhydes et cétones $\mathrm{C}_n\mathrm{H}_{2n}\mathrm{O}$ ($M = 14n + 16$) ; acides $\mathrm{C}_n\mathrm{H}_{2n}\mathrm{O_2}$ ($M = 14n + 32$). Pour X : $\dfrac{54,5}{12,0} : \dfrac{9,1}{1,0} : \dfrac{36,4}{16,0} \approx 4,54 : 9,1 : 2,28$, soit $2 : 4 : 1$.
correction: |
  > **1. Démarche.** On part de l’alcane et on regarde ce que change chaque groupe caractéristique.

  - **Alcool** : on remplace une liaison $\mathrm{C{-}H}$ par $\mathrm{C{-}O{-}H}$ ; le nombre d’hydrogènes ne change pas, on ajoute un oxygène : $\mathrm{C}_n\mathrm{H}_{2n+2}\mathrm{O}$.
  - **Aldéhyde ou cétone** : on remplace deux liaisons $\mathrm{C{-}H}$ d’un même carbone par une liaison double $\mathrm{C{=}O}$ : $\mathrm{C}_n\mathrm{H}_{2n}\mathrm{O}$.
  - **Acide carboxylique** : le carbone du bout de chaîne porte $\mathrm{C{=}O}$ et $\mathrm{{-}OH}$ ; par rapport à l’aldéhyde, on ajoute un oxygène : $\mathrm{C}_n\mathrm{H}_{2n}\mathrm{O_2}$.

  > **2. Démarche.** On additionne les masses molaires atomiques.

  Alcanes : $M = 12n + 2n + 2 = 14n + 2$ ; alcools : $14n + 18$ ; aldéhydes et cétones : $14n + 16$ ; acides : $14n + 32$ (en g·mol⁻¹).

  > **3. Démarche.** On écrit le pourcentage comme une fonction de $n$, on étudie son sens de variation, puis sa limite.

  $$
  p_n = \frac{12n}{14n + 2} = \frac{6n}{7n + 1} = \frac{6}{7} - \frac{6}{7(7n + 1)}.
  $$

  Quand $n$ augmente, $\dfrac{6}{7(7n + 1)}$ diminue, donc $p_n$ augmente ; et $p_n < \dfrac{6}{7}$ pour tout $n$. Quand $n$ devient très grand, $p_n$ tend vers $\dfrac{6}{7} \approx 85,7$ % : c’est la composition du motif $\mathrm{CH_2}$, qui se répète dans la chaîne. Par exemple : méthane $75$ %, octane $84,2$ %.

  > **4. Démarche.** On divise chaque pourcentage par la masse molaire de l’élément, puis on divise par le plus petit résultat.

  $$
  \frac{54,5}{12,0} \approx 4,54, \qquad \frac{9,1}{1,0} = 9,1, \qquad \frac{36,4}{16,0} \approx 2,28.
  $$

  En divisant par $2,28$ : $1,99 : 3,99 : 1$, soit $2 : 4 : 1$. Les atomes sont dans les proportions de $\mathrm{C_2H_4O}$ : la formule brute est $\left(\mathrm{C_2H_4O}\right)_k$.

  > **5. Démarche.** On compare $\left(\mathrm{C_2H_4O}\right)_k$ aux formules générales trouvées à la question 1.

  - Pour $k = 1$ : $\mathrm{C_2H_4O}$ est de la forme $\mathrm{C}_n\mathrm{H}_{2n}\mathrm{O}$ avec $n = 2$ : c’est l’éthanal, un aldéhyde (il n’existe pas de cétone à $2$ carbones).
  - Pour $k = 2$ : $\mathrm{C_4H_8O_2}$ est de la forme $\mathrm{C}_n\mathrm{H}_{2n}\mathrm{O_2}$ avec $n = 4$ : un acide carboxylique.

  La composition massique seule ne permet pas de trancher : il faut une autre information (masse molaire, spectre…).

  > **6. Démarche.** On exploite le spectre IR : $\mathrm{C{=}O}$ et $\mathrm{O{-}H}$ très large signent un acide carboxylique.

  La bande vers $1\,710$ cm⁻¹ révèle une liaison $\mathrm{C{=}O}$, et la bande très large de $2\,500$ à $3\,200$ cm⁻¹ une liaison $\mathrm{O{-}H}$ d’acide : X est un acide carboxylique, de formule $\mathrm{C_4H_8O_2}$. Deux molécules sont possibles :

  - $\mathrm{CH_3{-}CH_2{-}CH_2{-}COOH}$ : acide **butanoïque** ;
  - $\mathrm{CH_3{-}CH(CH_3){-}COOH}$ : acide **2-méthylpropanoïque**.

  > **7. Démarche.** On résout $\dfrac{16,0}{14n + 18} = 0,500$.

  $14n + 18 = 32,0$, donc $n = 1$ : l’alcool est le méthanol, $\mathrm{CH_3{-}OH}$ (formule $\mathrm{CH_4O}$).

  > **8. Démarche.** Même équation avec $0,300$ ; $n$ doit être un entier.

  $\dfrac{16,0}{14n + 18} = 0,300$ donne $14n + 18 \approx 53,3$, soit $n \approx 2,52$, qui n’est pas entier. Aucun alcool saturé, sans cycle et à un seul groupe $\mathrm{{-}OH}$ n’a cette composition : l’éthanol a $34,8$ % d’oxygène, les alcools à $3$ carbones en ont $26,7$ %. L’élève s’est trompé (ou l’espèce n’appartient pas à cette famille).

  **À retenir.** La composition massique donne seulement les **proportions** des atomes, donc une formule de la forme $\left(\mathrm{C}_x\mathrm{H}_y\mathrm{O}_z\right)_k$. Pour trouver la formule brute, il faut une information de plus, comme la famille (spectre IR) ou la masse molaire. Chaque famille a une formule générale en fonction du nombre $n$ de carbones.
---
