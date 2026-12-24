---
titre: Un sondage auprès des élèves de Première
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - probabilites-conditionnelles
ordre: 5
enonce: |
  Un lycée compte $500$ élèves de Première. On a relevé, pour chacun, s’il suit la spécialité mathématiques et s’il est demi-pensionnaire :

  | | Demi-pensionnaire | Externe | Total |
  | --- | --- | --- | --- |
  | Spécialité maths | $180$ | $120$ | $300$ |
  | Pas de spécialité maths | $120$ | $80$ | $200$ |
  | Total | $300$ | $200$ | $500$ |

  On choisit un élève au hasard. On note $M$ l’événement « il suit la spécialité maths » et $D$ l’événement « il est demi-pensionnaire ».

  **Partie A — Deux caractères indépendants ?**

  1. Calculer $P(M)$, $P(D)$ et $P(M \cap D)$.
  2. Calculer $P_M(D)$ et $P_D(M)$, puis traduire chacune de ces probabilités par une phrase.
  3. Les événements $M$ et $D$ sont-ils indépendants ? Interpréter.

  **Partie B — L’association sportive.**

  Parmi les élèves qui suivent la spécialité maths, $105$ font partie de l’association sportive ; parmi les autres, $45$. On note $A$ l’événement « l’élève fait partie de l’association sportive ».

  4. Construire un arbre pondéré qui commence par $M$ et $\overline{M}$, puis $A$ et $\overline{A}$.
  5. Calculer $P(A)$ avec la formule des probabilités totales, puis vérifier le résultat avec les effectifs.
  6. Les événements $M$ et $A$ sont-ils indépendants ?
  7. Un élève fait partie de l’association sportive. Quelle est la probabilité qu’il suive la spécialité maths ?
indices:
  - |
    Dans un tableau d’effectifs, $P(M) = \dfrac{\text{effectif de } M}{500}$. Pour $P_M(D)$, on se restreint à la ligne de $M$ : $P_M(D) = \dfrac{\text{effectif de } M \cap D}{\text{effectif de } M}$.
  - |
    Question 3 : compare $P(M \cap D)$ et $P(M) \times P(D)$. Question 4 : $P_M(A) = \dfrac{105}{300}$ et $P_{\overline{M}}(A) = \dfrac{45}{200}$. Question 7 : c’est une probabilité « inverse », $P_A(M) = \dfrac{P(M \cap A)}{P(A)}$.
correction: |
  **Partie A.**

  > **1. Démarche.** On choisit un élève au hasard parmi $500$ : chaque probabilité est un effectif divisé par $500$.

  On lit les effectifs dans le tableau et on les divise par le total, $500$.

  - $300$ élèves suivent la spécialité maths : $P(M) = \dfrac{300}{500} = 0{,}6$.
  - $300$ élèves sont demi-pensionnaires : $P(D) = \dfrac{300}{500} = 0{,}6$.
  - $180$ élèves sont dans les deux cas à la fois : $P(M \cap D) = \dfrac{180}{500} = 0{,}36$.

  > **2. Démarche.** Sachant $M$, on ne regarde plus que les $300$ élèves qui suivent la spécialité maths ; sachant $D$, que les $300$ demi-pensionnaires.

  **Étape 1 : $P_M(D)$.** Parmi les $300$ élèves de spécialité maths (première ligne), $180$ sont demi-pensionnaires :

  $$
  P_M(D) = \frac{180}{300} = 0{,}6.
  $$

  Parmi les élèves qui suivent la spécialité maths, $60\ \%$ sont demi-pensionnaires.

  **Étape 2 : $P_D(M)$.** Parmi les $300$ demi-pensionnaires (première colonne), $180$ suivent la spécialité maths :

  $$
  P_D(M) = \frac{180}{300} = 0{,}6.
  $$

  Parmi les demi-pensionnaires, $60\ \%$ suivent la spécialité maths.

  *Attention :* ce sont deux questions différentes. Elles ont ici la même réponse parce que les effectifs $M$ et $D$ sont égaux ($300$ chacun) ; en général, $P_M(D) \neq P_D(M)$.

  > **3. Démarche.** On applique la méthode du cours : on compare $P(M \cap D)$ et $P(M) \times P(D)$.

  **Étape 1 : calcul du produit.**

  $$
  P(M) \times P(D) = 0{,}6 \times 0{,}6 = 0{,}36.
  $$

  **Étape 2 : comparaison.** On a trouvé $P(M \cap D) = 0{,}36$ : les deux nombres sont égaux.

  **Conclusion.** Les événements $M$ et $D$ sont **indépendants**. Savoir qu’un élève suit la spécialité maths ne change pas la probabilité qu’il soit demi-pensionnaire : $P_M(D) = P(D) = 0{,}6$.

  **Partie B.**

  > **4. Démarche.** Sur chaque branche du deuxième niveau, on écrit une probabilité conditionnelle, calculée sur la bonne sous-population.

  **Étape 1 : premier niveau.** $P(M) = 0{,}6$, donc $P(\overline{M}) = 1 - 0{,}6 = 0{,}4$.

  **Étape 2 : second niveau.**

  - Parmi les $300$ élèves de spécialité maths, $105$ sont dans l’association : $P_M(A) = \dfrac{105}{300} = 0{,}35$, donc $P_M(\overline{A}) = 0{,}65$.
  - Parmi les $200$ autres, $45$ sont dans l’association : $P_{\overline{M}}(A) = \dfrac{45}{200} = 0{,}225$, donc $P_{\overline{M}}(\overline{A}) = 0{,}775$.

  **Étape 3 : arbre.**

  $$
  \begin{array}{ccccc}
   & & & \overset{0{,}35}{\nearrow} & A \\
   & \overset{0{,}6}{\nearrow} & M & & \\
   & & & \underset{0{,}65}{\searrow} & \overline{A} \\
  \bullet & & & & \\
   & & & \overset{0{,}225}{\nearrow} & A \\
   & \underset{0{,}4}{\searrow} & \overline{M} & & \\
   & & & \underset{0{,}775}{\searrow} & \overline{A}
  \end{array}
  $$

  > **5. Démarche.** $M$ et $\overline{M}$ forment une partition de l’univers : on additionne les probabilités des deux chemins qui mènent à $A$.

  D’après la formule des probabilités totales :

  $$
  \begin{aligned}
  P(A) &= P(M) \times P_M(A) + P(\overline{M}) \times P_{\overline{M}}(A) \\
  &= 0{,}6 \times 0{,}35 + 0{,}4 \times 0{,}225 \\
  &= 0{,}21 + 0{,}09 \\
  &= 0{,}3.
  \end{aligned}
  $$

  **Conclusion.** $P(A) = 0{,}3$ : $30\ \%$ des élèves de Première font partie de l’association sportive.

  *Vérification avec les effectifs :* $105 + 45 = 150$ élèves font partie de l’association, et $\dfrac{150}{500} = 0{,}3$.

  > **6. Démarche.** Même méthode qu’à la question 3.

  **Étape 1 : intersection.** D’après l’arbre :

  $$
  P(M \cap A) = 0{,}6 \times 0{,}35 = 0{,}21.
  $$

  **Étape 2 : produit.**

  $$
  P(M) \times P(A) = 0{,}6 \times 0{,}3 = 0{,}18.
  $$

  **Conclusion.** $0{,}21 \neq 0{,}18$, donc $M$ et $A$ ne sont **pas indépendants**. Les élèves de spécialité maths font plus souvent partie de l’association que les autres : $P_M(A) = 0{,}35$, alors que $P(A) = 0{,}3$.

  > **7. Démarche.** On connaît le résultat du deuxième niveau ($A$) et on cherche le premier ($M$) : on « remonte » l’arbre avec la définition de la probabilité conditionnelle.

  $$
  \begin{aligned}
  P_A(M) &= \frac{P(M \cap A)}{P(A)} \\
  &= \frac{0{,}21}{0{,}3} \\
  &= 0{,}7.
  \end{aligned}
  $$

  **Conclusion.** Sachant que l’élève fait partie de l’association sportive, la probabilité qu’il suive la spécialité maths est $0{,}7$.

  *Vérification avec les effectifs :* $\dfrac{105}{150} = 0{,}7$.

  **À retenir.** Dans un tableau, une probabilité conditionnelle se calcule en se restreignant à une ligne ou à une colonne. Pour tester l’indépendance, on **calcule** $P(A \cap B)$ et $P(A) \times P(B)$ et on les compare : l’intuition ne suffit pas.
---
