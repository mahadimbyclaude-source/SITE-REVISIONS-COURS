---
titre: La pièce truquée
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - probabilites-conditionnelles
  - suites
ordre: 3
enonce: |
  Un sac contient deux pièces d’apparence identique : une pièce équilibrée et une pièce truquée, qui tombe toujours sur Pile. On tire une pièce au hasard dans le sac, puis on la lance plusieurs fois, **sans la changer**. Avec la pièce équilibrée, les lancers sont indépendants.

  On note $T$ l’événement « la pièce tirée est la pièce truquée » et, pour tout entier $k \geq 1$, $A_k$ l’événement « le $k$-ième lancer donne Pile ».

  1. Calculer $P(A_1)$, puis $P_{A_1}(T)$.
  2. Calculer $P(A_1 \cap A_2)$. Les événements $A_1$ et $A_2$ sont-ils indépendants ? Comment est-ce possible, alors qu’avec chacune des deux pièces les lancers sont indépendants ?
  3. Pour tout entier $n \geq 1$, on note $E_n$ l’événement « les $n$ premiers lancers donnent Pile ». Montrer que $P(E_n) = \dfrac{1}{2} + \dfrac{1}{2^{n+1}}$, puis que $P_{E_n}(T) = \dfrac{2^n}{2^n + 1}$.
  4. On pose $q_n = P_{E_n}(T)$. Étudier le sens de variation de la suite $(q_n)$, et interpréter. Déterminer le plus petit entier $n$ tel que $q_n > 0{,}999$.
  5. Montrer que $P_{E_n}(A_{n+1}) = \dfrac{2^{n+1} + 1}{2^{n+1} + 2}$.
  6. Après dix Pile de suite, un ami affirme : « Face est maintenant plus probable, ça doit s’équilibrer. » Que lui répondre ? On distinguera le cas d’une pièce dont on sait qu’elle est équilibrée, et la situation de l’exercice.
indices:
  - |
    Piste générale : $T$ et $\overline{T}$ forment une partition de l’univers. Construis un arbre : la pièce d’abord, puis le résultat des lancers. Avec la pièce équilibrée, la probabilité d’obtenir $n$ Pile de suite est $\left(\dfrac{1}{2}\right)^n$ ; avec la pièce truquée, elle vaut $1$.
  - |
    Plus précis : $P(T \cap E_n) = \dfrac{1}{2}$, car la pièce truquée donne toujours Pile. Pour la question 5, remarque que $E_{n+1} = E_n \cap A_{n+1}$, donc $P_{E_n}(A_{n+1}) = \dfrac{P(E_{n+1})}{P(E_n)}$. Pour simplifier les fractions, multiplie le numérateur et le dénominateur par une puissance de $2$.
correction: |
  > **1. Démarche.** On applique la formule des probabilités totales avec la partition $T$, $\overline{T}$, puis on remonte l’arbre pour $P_{A_1}(T)$.

  $$
  \begin{aligned}
  P(A_1) &= P(T) \times P_T(A_1) + P(\overline{T}) \times P_{\overline{T}}(A_1) \\
  &= \frac{1}{2} \times 1 + \frac{1}{2} \times \frac{1}{2} \\
  &= \frac{3}{4}.
  \end{aligned}
  $$

  $$
  \begin{aligned}
  P_{A_1}(T) &= \frac{P(T \cap A_1)}{P(A_1)} \\
  &= \frac{\frac{1}{2}}{\frac{3}{4}} \\
  &= \frac{2}{3}.
  \end{aligned}
  $$

  Un seul Pile fait déjà passer la probabilité que la pièce soit truquée de $\dfrac{1}{2}$ à $\dfrac{2}{3}$.

  > **2. Démarche.** On calcule $P(A_1 \cap A_2)$ avec la même partition : sachant la pièce, les deux lancers donnent Pile avec une probabilité connue. Puis on compare avec $P(A_1) \times P(A_2)$.

  **Étape 1 : probabilité d’avoir deux fois Pile.** $P_T(A_1 \cap A_2) = 1$ et, les lancers de la pièce équilibrée étant indépendants, $P_{\overline{T}}(A_1 \cap A_2) = \dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$. Donc

  $$
  P(A_1 \cap A_2) = \frac{1}{2} \times 1 + \frac{1}{2} \times \frac{1}{4} = \frac{5}{8}.
  $$

  **Étape 2 : comparer avec le produit $P(A_1) \times P(A_2)$.** Par le même calcul qu’à la question 1, $P(A_2) = \dfrac{3}{4}$. Or $P(A_1) \times P(A_2) = \dfrac{9}{16} \neq \dfrac{10}{16} = \dfrac{5}{8}$ : $A_1$ et $A_2$ ne sont **pas indépendants**.

  *Interprétation :* les lancers sont indépendants **une fois la pièce connue**. Mais on ne sait pas quelle pièce on a. Un Pile au premier lancer rend la pièce truquée plus probable, donc un Pile au second lancer aussi :

  $$
  P_{A_1}(A_2) = \dfrac{\frac{5}{8}}{\frac{3}{4}} = \dfrac{5}{6}.
  $$

  C’est plus que $P(A_2) = \dfrac{3}{4}$.

  > **3. Démarche.** Même méthode qu’à la question 2 avec $n$ lancers : formule des probabilités totales, puis probabilité « inverse ». On simplifie en multipliant le numérateur et le dénominateur par $2^{n+1}$.

  **Étape 1 : probabilité de $E_n$.** $P_T(E_n) = 1$ et $P_{\overline{T}}(E_n) = \left(\dfrac{1}{2}\right)^n$, par indépendance des lancers de la pièce équilibrée. Donc

  $$
  \begin{aligned}
  P(E_n) &= \frac{1}{2} \times 1 + \frac{1}{2} \times \frac{1}{2^n} \\
  &= \frac{1}{2} + \frac{1}{2^{n+1}}.
  \end{aligned}
  $$

  **Étape 2 : probabilité que la pièce soit truquée.**

  $$
  \begin{aligned}
  P_{E_n}(T) &= \frac{P(T \cap E_n)}{P(E_n)} \\
  &= \frac{\frac{1}{2}}{\frac{1}{2} + \frac{1}{2^{n+1}}} \\
  &= \frac{2^n}{2^n + 1}.
  \end{aligned}
  $$

  Pour $n = 1$, on retrouve $\dfrac{2}{3}$.

  **Conclusion.** $P_{E_n}(T) = \dfrac{2^n}{2^n + 1}$.

  > **4. Démarche.** On écrit $q_n$ sous la forme $1 - \dfrac{1}{2^n + 1}$ pour suivre l’effet de $n$, puis on transforme l’inéquation en une condition sur $2^n$.

  **Étape 1 : transformer $q_n$.**

  $$
  q_n = \frac{2^n + 1 - 1}{2^n + 1} = 1 - \frac{1}{2^n + 1}.
  $$

  **Étape 2 : sens de variation.** Quand $n$ augmente, $2^n + 1$ augmente, donc $\dfrac{1}{2^n + 1}$ diminue et $q_n$ augmente : la suite $(q_n)$ est strictement croissante. Chaque nouveau Pile renforce le soupçon que la pièce est truquée ; $q_n$ se rapproche de $1$.

  **Étape 3 : résoudre l’inéquation.**

  $$
  \begin{aligned}
  q_n > 0{,}999 &\iff \frac{1}{2^n + 1} < 0{,}001 \\
  &\iff 2^n + 1 > 1000 \\
  &\iff 2^n > 999.
  \end{aligned}
  $$

  Or $2^9 = 512$ et $2^{10} = 1024$. Comme $2^n$ augmente avec $n$, le plus petit entier cherché est $n = 10$.

  > **5. Démarche.** $E_{n+1} = E_n \cap A_{n+1}$ : la probabilité conditionnelle est un quotient de deux probabilités déjà calculées. On simplifie en multipliant par $2^{n+2}$.

  $$
  \begin{aligned}
  P_{E_n}(A_{n+1}) &= \frac{P(E_n \cap A_{n+1})}{P(E_n)} \\
  &= \frac{P(E_{n+1})}{P(E_n)} \\
  &= \frac{\frac{1}{2} + \frac{1}{2^{n+2}}}{\frac{1}{2} + \frac{1}{2^{n+1}}} \\
  &= \frac{2^{n+1} + 1}{2^{n+1} + 2}.
  \end{aligned}
  $$

  Pour $n = 1$, on retrouve $\dfrac{5}{6}$ (question 2).

  > **6. Démarche.** On distingue les deux situations. Si la pièce est connue et équilibrée, les lancers sont indépendants : le passé ne change rien. Dans l’exercice, on applique la question 5 avec $n = 10$.

  **Étape 1 : comparer les deux situations.**

  - **Pièce dont on sait qu’elle est équilibrée** : les lancers sont indépendants, donc la probabilité d’obtenir Pile au lancer suivant reste $\dfrac{1}{2}$, quoi qu’il se soit passé avant. Une pièce n’a pas de mémoire : rien ne « doit s’équilibrer ».
  - **Situation de l’exercice** : $P_{E_{10}}(A_{11}) = \dfrac{2^{11} + 1}{2^{11} + 2} = \dfrac{2049}{2050} \approx 0{,}9995$. Pile est même presque certain, car après dix Pile la pièce est très probablement la pièce truquée ($q_{10} = \dfrac{1024}{1025}$).

  **Conclusion.** Dans les deux cas, l’ami a tort.

  **À retenir.** Des lancers indépendants **sachant la pièce** ne sont pas forcément indépendants quand la pièce est inconnue : chaque résultat renseigne sur la pièce, donc sur les lancers suivants. On calcule tout avec la partition $T$, $\overline{T}$ (probabilités totales), puis on « remonte » avec $P_B(A) = \dfrac{P(A \cap B)}{P(B)}$.
---
