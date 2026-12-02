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

  $X$ suit $\mathcal{B}\left(600\,;\,\dfrac{1}{6}\right)$ ; $E(X) = 600 \times \dfrac{1}{6} = 100$ et $\sigma(X) = \sqrt{600 \times \dfrac{1}{6} \times \dfrac{5}{6}} = \sqrt{\dfrac{250}{3}} \approx 9,13$.

  > **2. Démarche.** On lit le tableau : on cherche la première valeur qui dépasse $0,025$, puis la première qui atteint $0,975$.

  $P(X \leq 81) \approx 0,0193 \leq 0,025$ et $P(X \leq 82) \approx 0,0254 > 0,025$, donc $a = 82$. De même, $P(X \leq 117) \approx 0,9704 < 0,975$ et $P(X \leq 118) \approx 0,9768 \geq 0,975$, donc $b = 118$.

  > **3. Démarche.** On exprime la probabilité de l’intervalle avec des probabilités cumulées.

  $P(82 \leq X \leq 118) = P(X \leq 118) - P(X \leq 81) \approx 0,9768 - 0,0193 = 0,9575 \geq 0,95$.

  > **4. Démarche.** On compare la valeur observée à l’intervalle de fluctuation.

  La valeur observée, $120$, n’appartient pas à $\interff{82}{118}$. Avec un dé équilibré, une valeur aussi éloignée de $100$ avait moins de $5$ % de chances de se produire : on rejette l’hypothèse et l’on considère que le dé est truqué (il semble favoriser le $6$). Le risque de rejeter à tort l’hypothèse, alors que le dé est équilibré, est inférieur à $5$ %.

  > **5. Démarche.** Même comparaison.

  $110 \in \interff{82}{118}$ : on ne rejette pas l’hypothèse. Attention, cela ne **prouve** pas que le dé est équilibré : les observations sont seulement compatibles avec cette hypothèse.

  **À retenir.** Pour tester une hypothèse sur $p$, on détermine un intervalle de fluctuation $\interff{a}{b}$ du nombre de succès avec la loi $\mathcal{B}(n\,;\,p)$. Une observation hors de l’intervalle conduit à rejeter l’hypothèse, avec un risque d’erreur d’environ $5$ %.
---
