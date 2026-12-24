---
titre: Dépistage et fréquence de la maladie
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - probabilites-conditionnelles
  - second-degre
ordre: 2

enonce: |
  Une maladie touche une proportion $p$ de la population, avec $0 < p < 1$. Un test est positif ($T$) avec une probabilité $0{,}9$ pour une personne malade ($M$) et avec une probabilité $0{,}1$ pour une personne non malade.

  1. Construire l’arbre pondéré en fonction de $p$.
  2. Montrer que $P(T) = 0{,}8p + 0{,}1$.
  3. Montrer que $P_T(M) = \dfrac{0{,}9p}{0{,}8p + 0{,}1}$.
  4. Calculer $P_T(M)$ pour $p = 0{,}01$ puis pour $p = 0{,}1$. Commenter.
  5. Pour quelles valeurs de $p$ a-t-on $P_T(M) \geq 0{,}5$ ? Interpréter.

indices:
  - |
    Piste générale : $P(M) = p$ et $P(\overline{M}) = 1 - p$. Les probabilités conditionnelles sont $P_M(T) = 0{,}9$ et $P_{\overline{M}}(T) = 0{,}1$.
  - |
    Plus précis : $P(T) = 0{,}9p + 0{,}1(1 - p)$. Développe et réduis.
  - |
    Pour la question 5, comme $0{,}8p + 0{,}1 > 0$, tu peux multiplier les deux membres de l’inéquation par ce dénominateur sans changer le sens.

correction: |
  > **1. Démarche.** On construit l’arbre comme d’habitude, avec $p$ à la place d’un nombre : $P(M) = p$, donc $P(\overline{M}) = 1 - p$.

  $$
  \begin{array}{ccccc}
   & & & \overset{0{,}9}{\nearrow} & T \\
   & \overset{p}{\nearrow} & M & & \\
   & & & \underset{0{,}1}{\searrow} & \overline{T} \\
  \bullet & & & & \\
   & & & \overset{0{,}1}{\nearrow} & T \\
   & \underset{1 - p}{\searrow} & \overline{M} & & \\
   & & & \underset{0{,}9}{\searrow} & \overline{T}
  \end{array}
  $$

  > **2. Démarche.** On additionne les deux chemins qui mènent à $T$ (formule des probabilités totales), puis on développe et on réduit.

  $M$ et $\overline{M}$ forment une partition de l’univers, donc

  $$
  \begin{aligned}
  P(T) &= P(M) \times P_M(T) + P(\overline{M}) \times P_{\overline{M}}(T) \\
  &= p \times 0{,}9 + (1 - p) \times 0{,}1 \\
  &= 0{,}9p + 0{,}1 - 0{,}1p \\
  &= 0{,}8p + 0{,}1.
  \end{aligned}
  $$

  > **3. Démarche.** On applique la définition $P_T(M) = \dfrac{P(M \cap T)}{P(T)}$.

  $P(M \cap T) = P(M) \times P_M(T) = 0{,}9p$, et $P(T) = 0{,}8p + 0{,}1$ d’après la question 2. Donc

  $$
  P_T(M) = \frac{0{,}9p}{0{,}8p + 0{,}1}.
  $$

  > **4. Démarche.** On remplace $p$ par chaque valeur dans la formule.

  **Pour $p = 0{,}01$ :**

  $$
  \begin{aligned}
  P_T(M) &= \frac{0{,}9 \times 0{,}01}{0{,}8 \times 0{,}01 + 0{,}1} \\
  &= \frac{0{,}009}{0{,}108} \\
  &= \frac{1}{12} \approx 0{,}08.
  \end{aligned}
  $$

  **Pour $p = 0{,}1$ :**

  $$
  \begin{aligned}
  P_T(M) &= \frac{0{,}9 \times 0{,}1}{0{,}8 \times 0{,}1 + 0{,}1} \\
  &= \frac{0{,}09}{0{,}18} \\
  &= \frac{1}{2}.
  \end{aligned}
  $$

  *Commentaire :* avec le même test, une personne positive a environ $8\ \%$ de chances d’être malade si la maladie est rare, et $50\ \%$ si elle touche une personne sur dix. La fiabilité d’un résultat positif dépend donc beaucoup de la fréquence de la maladie.

  > **5. Démarche.** On résout une inéquation d’inconnue $p$. Le dénominateur est strictement positif : on peut multiplier les deux membres par ce nombre sans changer le sens.

  Comme $p > 0$, on a $0{,}8p + 0{,}1 > 0$. Donc

  $$
  \begin{aligned}
  & \frac{0{,}9p}{0{,}8p + 0{,}1} \geq 0{,}5 \\
  \iff\ & 0{,}9p \geq 0{,}5(0{,}8p + 0{,}1) \\
  \iff\ & 0{,}9p \geq 0{,}4p + 0{,}05 \\
  \iff\ & 0{,}5p \geq 0{,}05 \\
  \iff\ & p \geq 0{,}1.
  \end{aligned}
  $$

  **Conclusion.** $P_T(M) \geq 0{,}5$ si et seulement si $0{,}1 \leq p < 1$. Il faut donc qu’au moins $10\ \%$ de la population soit malade pour qu’une personne positive ait au moins une chance sur deux d’être réellement malade. C’est cohérent avec la question 4.

  **À retenir.** Un paramètre ne change rien à la méthode : arbre, probabilités totales, puis probabilité conditionnelle. Avant de multiplier une inégalité par une expression, on vérifie toujours son signe.
---
