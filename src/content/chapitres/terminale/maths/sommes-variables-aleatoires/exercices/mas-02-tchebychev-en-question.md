---
titre: L’inégalité de Bienaymé-Tchebychev en question
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - sommes-variables-aleatoires
  - loi-binomiale
  - Second degré (Première)
ordre: 2
enonce: |
  L’inégalité de Bienaymé-Tchebychev affirme que, pour toute variable aléatoire $X$ et tout réel $\delta > 0$ :

  $$
  P\big(|X - E(X)| \geq \delta\big) \leq \frac{V(X)}{\delta^2}.
  $$

  On va la démontrer, montrer qu’on ne peut pas l’améliorer en général, puis constater qu’elle est souvent très prudente.

  **Partie A. Une démonstration**

  1. **Inégalité de Markov.** Soit $Y$ une variable aléatoire à valeurs **positives**, qui prend les valeurs $y_1, \ldots, y_r$ avec les probabilités $p_1, \ldots, p_r$, et soit $a > 0$. Montrer que $E(Y) \geq a\,P(Y \geq a)$. On pourra ne garder, dans la somme qui définit $E(Y)$, que les termes pour lesquels $y_i \geq a$.
  2. En appliquant l’inégalité de Markov à $Y = \big(X - E(X)\big)^2$ et à $a = \delta^2$, démontrer l’inégalité de Bienaymé-Tchebychev.

  **Partie B. On ne peut pas faire mieux**

  3. Soit $\delta > 0$ et $c \in \interof{0}{1}$. On considère la variable aléatoire $X$ qui prend les valeurs $-\delta$, $0$ et $\delta$ avec les probabilités respectives $\dfrac{c}{2}$, $1 - c$ et $\dfrac{c}{2}$. Calculer $E(X)$, $V(X)$ et $P\big(|X - E(X)| \geq \delta\big)$. Conclure.

  **Partie C. Mais elle est souvent pessimiste**

  4. On lance $100$ fois une pièce équilibrée, et on note $X$ le nombre de « pile ». Majorer $P\big(|X - 50| \geq 10\big)$ avec l’inégalité, puis calculer cette probabilité à la calculatrice. Comparer.
  5. On lance $n$ fois une pièce qui tombe sur « pile » avec une probabilité $p$ **inconnue**, et on note $F_n$ la fréquence de « pile ».
     1. Montrer que $V(F_n) = \dfrac{p(1 - p)}{n}$, puis que $p(1 - p) \leq \dfrac{1}{4}$ pour tout $p \in \interff{0}{1}$.
     2. Déterminer, à l’aide de l’inégalité, un nombre de lancers $n$ qui garantit, quel que soit $p$, que $P\big(|F_n - p| \geq 0{,}01\big) \leq 0{,}05$.
     3. Pour une pièce équilibrée et $n = 10\,000$, la calculatrice donne $P\big(|F_n - 0{,}5| \geq 0{,}01\big) \approx 0{,}046\,6$. Que peut-on en penser ?
indices:
  - |
    Piste générale : dans $E(Y) = \displaystyle\sum y_i\,p_i$, tous les termes sont positifs ; si l’on en enlève, la somme diminue. Les termes restants vérifient $y_i \geq a$. Pour la partie A, $|X - E(X)| \geq \delta$ équivaut à $\big(X - E(X)\big)^2 \geq \delta^2$.
  - |
    Plus précis : $E(Y) \geq \displaystyle\sum_{y_i \geq a} y_i\,p_i \geq a \sum_{y_i \geq a} p_i = a\,P(Y \geq a)$, et $E\left(\big(X - E(X)\big)^2\right) = V(X)$. En 5, $F_n = \dfrac{S_n}{n}$ où $S_n$ suit $\mathcal{B}(n\,;p)$, et $\dfrac{1}{4} - p(1 - p) = \left(p - \dfrac{1}{2}\right)^2$.
correction: |
  > **1. Démarche.** On minore la somme qui définit $E(Y)$ en supprimant des termes positifs, puis en minorant chaque $y_i$ restant par $a$.

  Comme les $y_i$ et les $p_i$ sont positifs, en ne gardant que les indices $i$ tels que $y_i \geq a$ :

  $$
  \begin{aligned}
  E(Y) &= \sum_{i=1}^{r} y_i\,p_i \geq \sum_{i \,:\, y_i \geq a} y_i\,p_i \geq \sum_{i \,:\, y_i \geq a} a\,p_i \\
  &= a\,P(Y \geq a).
  \end{aligned}
  $$

  > **2. Démarche.** On traduit l’événement $|X - E(X)| \geq \delta$ avec un carré, puis on applique Markov ; l’espérance de $\big(X - E(X)\big)^2$ est la variance.

  **Étape 1 : traduire l’événement avec un carré.** On pose $Y = \big(X - E(X)\big)^2$. C’est une variable aléatoire à valeurs positives et, par définition de la variance, $E(Y) = V(X)$. La fonction carré est croissante sur $\interfo{0}{+\infty}$ et $\delta > 0$, donc

  $$
  |X - E(X)| \geq \delta \iff Y \geq \delta^2.
  $$

  **Étape 2 : appliquer l’inégalité de Markov.** Avec $a = \delta^2 > 0$ :

  $$
  \begin{aligned}
  P\big(|X - E(X)| \geq \delta\big) &= P\left(Y \geq \delta^2\right) \\
  &\leq \frac{E(Y)}{\delta^2} \\
  &= \frac{V(X)}{\delta^2}.
  \end{aligned}
  $$

  **Conclusion.** On a démontré l’inégalité de Bienaymé-Tchebychev.

  > **3. Démarche.** Calcul direct ; on compare la probabilité obtenue à la majoration $\dfrac{V(X)}{\delta^2}$.

  **Étape 1 : espérance.**

  $$
  \begin{aligned}
  E(X) &= -\delta \times \frac{c}{2} + 0 \times (1 - c) + \delta \times \frac{c}{2} \\
  &= 0.
  \end{aligned}
  $$

  **Étape 2 : variance.**

  $$
  \begin{aligned}
  V(X) &= E\left(X^2\right) - E(X)^2 \\
  &= \delta^2 \times \frac{c}{2} + 0 + \delta^2 \times \frac{c}{2} - 0 \\
  &= c\,\delta^2.
  \end{aligned}
  $$

  **Étape 3 : probabilité.**

  $$
  \begin{aligned}
  P\big(|X| \geq \delta\big) &= P(X = -\delta) + P(X = \delta) \\
  &= \frac{c}{2} + \frac{c}{2} \\
  &= c.
  \end{aligned}
  $$

  **Étape 4 : comparaison.** Le majorant vaut $\dfrac{V(X)}{\delta^2} = \dfrac{c\,\delta^2}{\delta^2} = c$ : c’est exactement la probabilité calculée.

  **Conclusion.** L’inégalité est une **égalité** pour cette variable aléatoire. On ne peut donc pas remplacer $\dfrac{V(X)}{\delta^2}$ par une quantité plus petite qui conviendrait pour toutes les variables aléatoires.

  > **4. Démarche.** $X$ suit $\mathcal{B}\left(100\,;\dfrac{1}{2}\right)$, d’espérance $50$ et de variance $25$.

  **Étape 1 : espérance et variance.** $X$ suit la loi $\mathcal{B}\left(100\,;\,\dfrac{1}{2}\right)$ :

  $$
  E(X) = 100 \times \frac{1}{2} = 50
  $$

  et

  $$
  \begin{aligned}
  V(X) &= 100 \times \frac{1}{2} \times \frac{1}{2} \\
  &= 25.
  \end{aligned}
  $$

  **Étape 2 : majoration.** L’inégalité de Bienaymé-Tchebychev avec $\delta = 10$ donne

  $$
  P\big(|X - 50| \geq 10\big) \leq \frac{25}{10^2} = 0{,}25.
  $$

  **Étape 3 : valeur exacte.** La loi est symétrique par rapport à $50$. À la calculatrice :

  $$
  \begin{aligned}
  P\big(|X - 50| \geq 10\big) &= P(X \leq 40) + P(X \geq 60) \\
  &= 2P(X \leq 40) \approx 0{,}056\,9.
  \end{aligned}
  $$

  **Conclusion.** La majoration est vraie, mais environ quatre fois trop grande.

  > **5.a. Démarche.** $F_n = \dfrac{S_n}{n}$ où $S_n$ suit une loi binomiale ; puis on écrit $\dfrac{1}{4} - p(1 - p)$ comme un carré.

  **Étape 1 : variance de $F_n$.** On a $F_n = \dfrac{S_n}{n}$, où $S_n$, le nombre de « pile », suit la loi $\mathcal{B}(n\,;\,p)$. Donc $V(S_n) = np(1 - p)$ et

  $$
  \begin{aligned}
  V(F_n) &= \frac{1}{n^2}V(S_n) \\
  &= \frac{np(1 - p)}{n^2} \\
  &= \frac{p(1 - p)}{n}.
  \end{aligned}
  $$

  **Étape 2 : majoration de $p(1 - p)$.**

  $$
  \begin{aligned}
  \frac{1}{4} - p(1 - p) &= p^2 - p + \frac{1}{4} \\
  &= \left(p - \frac{1}{2}\right)^2 \geq 0.
  \end{aligned}
  $$

  **Conclusion.** $V(F_n) = \dfrac{p(1 - p)}{n}$ et $p(1 - p) \leq \dfrac{1}{4}$, avec égalité pour $p = \dfrac{1}{2}$.

  > **5.b. Démarche.** On majore $\dfrac{V(F_n)}{\delta^2}$ par une quantité qui ne dépend pas de $p$, et on choisit $n$ pour qu’elle soit inférieure à $0{,}05$.

  $E(F_n) = p$. D’après l’inégalité et la question 5.a :

  $$
  \begin{aligned}
  & P\big(|F_n - p| \geq 0{,}01\big) \\
  \leq\ & \frac{p(1 - p)}{n \times 0{,}01^2} \\
  \leq\ & \frac{1}{4n \times 0{,}000\,1} \\
  =\ & \frac{2\,500}{n}.
  \end{aligned}
  $$

  Il suffit que $\dfrac{2\,500}{n} \leq 0{,}05$, c’est-à-dire $n \geq 50\,000$. Avec $50\,000$ lancers, la fréquence est à moins de $0{,}01$ de $p$ avec une probabilité au moins $0{,}95$, quel que soit $p$.

  > **5.c. Démarche.** On compare le nombre de lancers garanti par l’inégalité et ce que donne le calcul exact.

  **Étape 1 : ce que donne le calcul exact.** Avec seulement $10\,000$ lancers, la probabilité d’un écart d’au moins $0{,}01$ est déjà inférieure à $0{,}05$ pour une pièce équilibrée. C’est pourtant le cas le moins favorable, puisque $p(1 - p)$ est alors maximal.

  **Étape 2 : comparaison.** L’inégalité de Bienaymé-Tchebychev demande environ cinq fois plus de lancers.

  **Conclusion.** Elle est donc loin d’être optimale ici. C’est le prix de sa généralité : elle n’utilise que l’espérance et la variance, et elle vaut pour toutes les lois, y compris celles de la partie B.

  **À retenir.** L’inégalité de Bienaymé-Tchebychev se déduit de l’inégalité de Markov, $P(Y \geq a) \leq \dfrac{E(Y)}{a}$ pour $Y$ positive, appliquée au carré de l’écart à l’espérance. Elle ne peut pas être améliorée en général, mais pour une loi connue, comme une loi binomiale, un calcul direct est bien plus précis.
---
