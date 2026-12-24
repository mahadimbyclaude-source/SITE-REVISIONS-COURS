---
titre: Ce dé est-il truqué ?
type: application
notion: Intervalle de fluctuation
difficulte: Moyen
ordre: 9

enonce: |
  Pour tester un dé, on le lance $600$ fois et l’on obtient $120$ fois le chiffre $6$. On fait l’hypothèse que le dé est équilibré, et l’on note $X$ le nombre de $6$ obtenus en $600$ lancers.

  1. Sous cette hypothèse, quelle est la loi de $X$ ? Calculer son espérance et son écart-type (au centième).
  2. La calculatrice donne les valeurs suivantes (arrondies au dix-millième) :

     | $k$ | $81$ | $82$ | $117$ | $118$ |
     | --- | --- | --- | --- | --- |
     | $P(X \leq k)$ | $0,0193$ | $0,0254$ | $0,9704$ | $0,9768$ |

     Déterminer le plus petit entier $a$ tel que $P(X \leq a) > 0,025$ et le plus petit entier $b$ tel que $P(X \leq b) \geq 0,975$.
  3. Justifier que $P(a \leq X \leq b) \geq 0,95$.
  4. Peut-on considérer, au seuil de $95$ %, que le dé est truqué ? Quel est le risque de se tromper ?
  5. Un autre test donne $110$ fois le $6$ en $600$ lancers. Que conclure ?

indices:
  - |
    Si le dé est équilibré, chaque lancer donne $6$ avec la probabilité $\dfrac{1}{6}$, indépendamment des autres. Question 3 : $P(a \leq X \leq b) = P(X \leq b) - P(X \leq a - 1)$.
  - |
    Si la valeur observée n’est pas dans l’intervalle $\interff{a}{b}$, on rejette l’hypothèse : une telle valeur n’avait que très peu de chances de se produire avec un dé équilibré. Si elle est dans l’intervalle, on ne peut pas conclure que le dé est truqué.

correction: |
  > **1. Démarche.** Sous l’hypothèse, on a un schéma de Bernoulli : $600$ lancers identiques et indépendants, succès « obtenir $6$ » de probabilité $\dfrac{1}{6}$.

  **Étape 1 : loi.** Un lancer est une épreuve de Bernoulli de succès « obtenir $6$ », de probabilité $\dfrac{1}{6}$ si le dé est équilibré. On la répète $600$ fois de façon identique et indépendante. $X$ suit donc la loi $\mathcal{B}\left(600\,;\,\dfrac{1}{6}\right)$.

  **Étape 2 : espérance et écart-type.**

  $$
  \begin{aligned}
  E(X) &= 600 \times \frac{1}{6} \\
  &= 100 \\
  \sigma(X) &= \sqrt{600 \times \frac{1}{6} \times \frac{5}{6}} \\
  &= \sqrt{\frac{250}{3}} \approx 9{,}13
  \end{aligned}
  $$

  **Conclusion.** Avec un dé équilibré, on attend en moyenne $100$ fois le $6$, avec un écart-type d’environ $9{,}13$.

  > **2. Démarche.** On lit le tableau : on cherche la première valeur qui dépasse $0{,}025$, puis la première qui atteint $0{,}975$.

  **Entier $a$.** $P(X \leq 81) \approx 0{,}0193$ ne dépasse pas $0{,}025$, mais $P(X \leq 82) \approx 0{,}0254$ le dépasse. Donc $a = 82$.

  **Entier $b$.** $P(X \leq 117) \approx 0{,}9704$ n’atteint pas $0{,}975$, mais $P(X \leq 118) \approx 0{,}9768$ l’atteint. Donc $b = 118$.

  > **3. Démarche.** On exprime la probabilité de l’intervalle avec des probabilités cumulées.

  On retire les valeurs de $0$ à $81$ :

  $$
  \begin{aligned}
  P(82 \leq X \leq 118) &= P(X \leq 118) - P(X \leq 81) \\
  &\approx 0{,}9768 - 0{,}0193 \\
  &\approx 0{,}9575.
  \end{aligned}
  $$

  **Conclusion.** $P(a \leq X \leq b) \approx 0{,}9575 \geq 0{,}95$.

  > **4. Démarche.** On compare la valeur observée à l’intervalle de fluctuation.

  **Étape 1 : comparaison.** $120$ n’appartient pas à $\interff{82}{118}$. Avec un dé équilibré, une valeur hors de cet intervalle a moins de $5$ % de chances de se produire.

  **Conclusion.** On rejette l’hypothèse : au seuil de $95$ %, on considère que le dé est truqué (il semble favoriser le $6$). Le risque de se tromper, c’est-à-dire d’accuser à tort un dé équilibré, est inférieur à $5$ %.

  > **5. Démarche.** Même comparaison.

  $110$ appartient à $\interff{82}{118}$.

  **Conclusion.** On ne rejette pas l’hypothèse. Attention, cela ne **prouve** pas que le dé est équilibré : le résultat est seulement compatible avec cette hypothèse.

  **À retenir.** Pour tester une hypothèse sur $p$, on détermine un intervalle de fluctuation $\interff{a}{b}$ du nombre de succès avec la loi $\mathcal{B}(n\,;\,p)$. Une observation hors de l’intervalle conduit à rejeter l’hypothèse, avec un risque d’erreur d’environ $5$ %.
---
