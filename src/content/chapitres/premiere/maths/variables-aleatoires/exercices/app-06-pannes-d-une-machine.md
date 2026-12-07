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

  $$
  E(X) = 0 \times 0,5 + 1 \times 0,3 + 2 \times 0,15 + 3 \times 0,05 = 0 + 0,3 + 0,3 + 0,15 = 0,75.
  $$

  Sur un grand nombre de semaines, la machine tombe en panne en moyenne $0,75$ fois par semaine.

  > **2. Démarche.** L’espérance est une moyenne par semaine : sur $52$ semaines, on multiplie par $52$.

  On peut prévoir environ $52 \times 0,75 = 39$ pannes sur l’année.

  > **3. Démarche.** Le coût est proportionnel au nombre de pannes : chaque valeur de $X$ donne une valeur de $C$, avec la même probabilité.

  | $c_i$ | $0$ | $200$ | $400$ | $600$ |
  | --- | --- | --- | --- | --- |
  | $P(C = c_i)$ | $0,5$ | $0,3$ | $0,15$ | $0,05$ |

  $$
  E(C) = 0 \times 0,5 + 200 \times 0,3 + 400 \times 0,15 + 600 \times 0,05 = 60 + 60 + 30 = 150.
  $$

  Le coût moyen des réparations est de $150$ € par semaine. On retrouve $200 \times E(X) = 200 \times 0,75 = 150$.

  **À retenir.** L’espérance se calcule en pondérant chaque valeur par sa probabilité et s’interprète comme une moyenne à long terme. Elle n’a pas besoin d’être un entier : $0,75$ panne par semaine a un sens en moyenne.
---
