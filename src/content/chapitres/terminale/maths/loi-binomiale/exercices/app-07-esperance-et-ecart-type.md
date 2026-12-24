---
titre: Espérance et écart-type d’une loi binomiale
type: application
notion: Espérance et variance
difficulte: Facile
ordre: 7

enonce: |
  1. Une variable $X$ suit la loi $\mathcal{B}(50\,;\,0,2)$. Calculer $E(X)$, $V(X)$ et $\sigma(X)$ (au centième).
  2. Une basketteuse réussit chaque lancer franc avec la probabilité $0,75$, indépendamment des autres. Elle tire $40$ lancers francs. On note $R$ le nombre de lancers réussis.
     1. Quelle est la loi de $R$ ?
     2. Combien de lancers peut-elle espérer réussir en moyenne ? Calculer l’écart-type de $R$.
  3. Une variable $Y$ suit une loi binomiale $\mathcal{B}(n\,;\,p)$ avec $E(Y) = 12$ et $V(Y) = 8,4$. Déterminer $n$ et $p$.
  4. Un joueur gagne $2$ € par lancer franc réussi de la basketteuse et perd $3$ € par lancer raté. Exprimer son gain $G$ en fonction de $R$, puis calculer $E(G)$.

indices:
  - |
    $E(X) = np$, $V(X) = np(1 - p)$, $\sigma(X) = \sqrt{V(X)}$. Pour la question 3, divise $V(Y)$ par $E(Y)$ : on obtient $1 - p$.
  - |
    Le nombre de lancers ratés est $40 - R$, donc $G = 2R - 3(40 - R)$. Utilise ensuite $E(aR + b) = aE(R) + b$.

correction: |
  > **1. Démarche.** Application directe des formules avec $n = 50$ et $p = 0{,}2$.

  $$
  \begin{aligned}
  E(X) &= np = 50 \times 0{,}2 = 10 \\
  V(X) &= np(1 - p) = 10 \times 0{,}8 = 8 \\
  \sigma(X) &= \sqrt{V(X)} = \sqrt{8} \approx 2{,}83
  \end{aligned}
  $$

  > **2. Démarche.** On reconnaît un schéma de Bernoulli (lancers identiques et indépendants, succès « réussi »), puis on applique les formules.

  **2.a.** Un lancer franc est une épreuve de Bernoulli : le succès est « le lancer est réussi », de probabilité $0{,}75$. On la répète $40$ fois de façon identique et indépendante, et $R$ compte les succès. Donc $R$ suit la loi $\mathcal{B}(40\,;\,0{,}75)$.

  **2.b.**

  $$
  \begin{aligned}
  E(R) &= 40 \times 0{,}75 \\
  &= 30 \\
  \sigma(R) &= \sqrt{40 \times 0{,}75 \times 0{,}25} \\
  &= \sqrt{7{,}5} \approx 2{,}74
  \end{aligned}
  $$

  **Conclusion.** Elle peut espérer réussir en moyenne $30$ lancers, avec un écart-type d’environ $2{,}74$.

  > **3. Démarche.** Deux équations, deux inconnues $n$ et $p$ : c’est un système. On remplace $np$ par $12$ dans la seconde équation, ce qui élimine $n$.

  **Étape 1 : système.** $E(Y) = np$ et $V(Y) = np(1 - p)$, donc :

  $$
  \begin{aligned}
  & \begin{cases} np = 12 \\ np(1 - p) = 8{,}4 \end{cases} \\[6pt]
  \iff\ & \begin{cases} np = 12 \\ 12(1 - p) = 8{,}4 \end{cases} \\[6pt]
  \iff\ & \begin{cases} np = 12 \\ p = 0{,}3 \end{cases} \\[6pt]
  \iff\ & \begin{cases} n = 40 \\ p = 0{,}3 \end{cases}
  \end{aligned}
  $$

  **Étape 2 : détail des calculs.** $1 - p = \dfrac{8{,}4}{12} = 0{,}7$, donc $p = 0{,}3$. Puis $n = \dfrac{12}{0{,}3} = 40$.

  **Conclusion.** $n = 40$ et $p = 0{,}3$ : $Y$ suit la loi $\mathcal{B}(40\,;\,0{,}3)$.

  > **4. Démarche.** On écrit le gain comme une fonction affine de $R$, puis on utilise la linéarité de l’espérance.

  **Étape 1 : gain en fonction de $R$.** Il y a $R$ lancers réussis et $40 - R$ lancers ratés :

  $$
  \begin{aligned}
  G &= 2R - 3(40 - R) \\
  &= 2R - 120 + 3R \\
  &= 5R - 120.
  \end{aligned}
  $$

  **Étape 2 : espérance.** $E(G) = 5E(R) - 120 = 5 \times 30 - 120 = 30$.

  **Conclusion.** $G = 5R - 120$, et le joueur gagne en moyenne $30$ €.

  **À retenir.** Pour une loi binomiale : $E(X) = np$, $V(X) = np(1 - p)$. Le quotient $\dfrac{V(X)}{E(X)} = 1 - p$ permet de retrouver les paramètres. Un gain affine en $X$ a pour espérance $aE(X) + b$.
---
