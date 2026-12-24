---
titre: Les pannes d’une machine
type: application
notion: Espérance
difficulte: Facile
ordre: 6

enonce: |
  Le nombre $X$ de pannes d’une machine au cours d’une semaine suit la loi suivante :

  | $x_i$ | $0$ | $1$ | $2$ | $3$ |
  | --- | --- | --- | --- | --- |
  | $P(X = x_i)$ | $0,5$ | $0,3$ | $0,15$ | $0,05$ |

  1. Calculer l’espérance $E(X)$ et l’interpréter.
  2. Combien de pannes peut-on prévoir sur une année de $52$ semaines ?
  3. Chaque panne coûte $200$ € de réparation. On note $C$ le coût des réparations sur une semaine. Donner la loi de $C$, puis calculer $E(C)$.

indices:
  - |
    $E(X) = \sum p_i\,x_i$ : multiplie chaque valeur par sa probabilité, puis additionne. L’espérance est un nombre moyen de pannes **par semaine**.
  - |
    $C = 200X$ : $C$ prend les valeurs $0$, $200$, $400$ et $600$, avec les mêmes probabilités que $X$.

correction: |
  > **1. Démarche.** On applique la définition de l’espérance, puis on l’interprète comme une moyenne sur un grand nombre de semaines.

  **Étape 1 : calcul.** On multiplie chaque valeur par sa probabilité, puis on additionne :

  $$
  \begin{aligned}
  E(X) &= 0 \times 0{,}5 + 1 \times 0{,}3 + 2 \times 0{,}15 + 3 \times 0{,}05 \\
  &= 0 + 0{,}3 + 0{,}3 + 0{,}15 \\
  &= 0{,}75.
  \end{aligned}
  $$

  **Étape 2 : interprétation.** Sur un grand nombre de semaines, la machine tombe en panne en moyenne $0{,}75$ fois par semaine, c’est-à-dire environ $3$ fois en $4$ semaines.

  > **2. Démarche.** L’espérance est une moyenne par semaine : sur $52$ semaines, on multiplie par $52$.

  $$
  52 \times 0{,}75 = 39.
  $$

  **Conclusion.** On peut prévoir environ $39$ pannes sur l’année. C’est une prévision moyenne : le nombre réel peut être un peu différent.

  > **3. Démarche.** Le coût est proportionnel au nombre de pannes : chaque valeur de $X$ donne une valeur de $C$, avec la même probabilité.

  **Étape 1 : valeurs de $C$.** Chaque panne coûte $200$ €, donc $C = 200X$. Quand $X$ vaut $0$, $1$, $2$ ou $3$, le coût vaut $0$, $200$, $400$ ou $600$ €.

  **Étape 2 : loi de $C$.** Les probabilités ne changent pas, car par exemple $\{C = 400\}$ et $\{X = 2\}$ sont le même événement :

  | $c_i$ | $0$ | $200$ | $400$ | $600$ |
  | --- | --- | --- | --- | --- |
  | $P(C = c_i)$ | $0{,}5$ | $0{,}3$ | $0{,}15$ | $0{,}05$ |

  **Étape 3 : espérance de $C$.**

  $$
  \begin{aligned}
  E(C) &= 0 \times 0{,}5 + 200 \times 0{,}3 + 400 \times 0{,}15 + 600 \times 0{,}05 \\
  &= 0 + 60 + 60 + 30 \\
  &= 150.
  \end{aligned}
  $$

  *Vérification :* comme $C = 200X$, on a $E(C) = 200 \times E(X) = 200 \times 0{,}75 = 150$.

  **Conclusion.** Le coût moyen des réparations est de $150$ € par semaine.

  **À retenir.** L’espérance se calcule en pondérant chaque valeur par sa probabilité et s’interprète comme une moyenne à long terme. Elle n’a pas besoin d’être un entier : $0{,}75$ panne par semaine a un sens en moyenne.
---
