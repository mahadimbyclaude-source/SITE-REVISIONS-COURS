---
titre: Deux alarmes valent mieux qu’une
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - probabilites-conditionnelles
  - Puissances (Seconde)
ordre: 9
enonce: |
  Un entrepôt est protégé par deux alarmes, qui fonctionnent indépendamment l’une de l’autre. En cas d’intrusion, la première se déclenche avec la probabilité $0{,}9$ et la seconde avec la probabilité $0{,}8$. Une intrusion a lieu. On note $A$ l’événement « la première alarme se déclenche » et $B$ l’événement « la seconde alarme se déclenche ».

  1. Calculer la probabilité que les deux alarmes se déclenchent.
  2. Calculer la probabilité qu’au moins une alarme se déclenche, de deux façons : avec la formule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, puis avec l’événement contraire.
  3. Calculer la probabilité qu’une seule des deux alarmes se déclenche.
  4. Une seule alarme s’est déclenchée. Quelle est la probabilité que ce soit la première ? Donner la valeur exacte, puis une valeur approchée à $10^{-2}$ près.
  5. Au moins une alarme s’est déclenchée. Quelle est la probabilité que les deux se soient déclenchées ?
  6. On remplace ce système par $n$ alarmes identiques à la seconde, qui fonctionnent indépendamment les unes des autres ($n \geq 1$).
     1. Montrer que la probabilité qu’au moins une alarme se déclenche vaut $1 - 0{,}2^n$.
     2. Combien d’alarmes faut-il au minimum pour que cette probabilité dépasse $0{,}999$ ?
indices:
  - |
    Les alarmes sont indépendantes : $P(A \cap B) = P(A) \times P(B)$, et c’est encore vrai pour les événements contraires $\overline{A}$ et $\overline{B}$. « Au moins une » a pour contraire « aucune ».
  - |
    Question 3 : « une seule alarme » est la réunion des événements incompatibles $A \cap \overline{B}$ et $\overline{A} \cap B$. Question 4 : divise $P(A \cap \overline{B})$ par la probabilité de la question 3. Question 6 : calcule $0{,}2^n$ pour $n = 1, 2, 3\dots$ à la calculatrice.
correction: |
  > **1. Démarche.** Les deux alarmes sont indépendantes : la probabilité de l’intersection est le produit des probabilités.

  $P(A \cap B) = P(A) \times P(B) = 0{,}9 \times 0{,}8 = 0{,}72$.

  > **2. Démarche.** Première façon : la formule de la réunion. Seconde façon : le contraire de « au moins une alarme » est « aucune alarme », c’est-à-dire $\overline{A} \cap \overline{B}$. Comme $A$ et $B$ sont indépendants, $\overline{A}$ et $\overline{B}$ le sont aussi.

  $$
  P(A \cup B) = 0{,}9 + 0{,}8 - 0{,}72 = 0{,}98.
  $$

  $$
  P(A \cup B) = 1 - P(\overline{A} \cap \overline{B}) = 1 - 0{,}1 \times 0{,}2 = 1 - 0{,}02 = 0{,}98.
  $$

  > **3. Démarche.** « Une seule alarme » se produit de deux façons incompatibles : la première seule, ou la seconde seule. On additionne, en utilisant l’indépendance de $A$ et $\overline{B}$, et de $\overline{A}$ et $B$.

  $$
  P(A \cap \overline{B}) + P(\overline{A} \cap B) = 0{,}9 \times 0{,}2 + 0{,}1 \times 0{,}8 = 0{,}18 + 0{,}08 = 0{,}26.
  $$

  > **4. Démarche.** On note $U$ l’événement « une seule alarme se déclenche ». Sachant $U$, « c’est la première » correspond à $A \cap \overline{B}$ : on calcule $P_U(A)$.

  $$
  P_U(A) = \frac{P(A \cap \overline{B})}{P(U)} = \frac{0{,}18}{0{,}26} = \frac{9}{13} \approx 0{,}69.
  $$

  > **5. Démarche.** Si les deux alarmes se déclenchent, alors au moins une se déclenche : $(A \cap B) \cap (A \cup B) = A \cap B$.

  $$
  P_{A \cup B}(A \cap B) = \frac{P(A \cap B)}{P(A \cup B)} = \frac{0{,}72}{0{,}98} = \frac{36}{49} \approx 0{,}73.
  $$

  > **6.a. Démarche.** Comme à la question 2, on passe par le contraire : « aucune des $n$ alarmes ne se déclenche ». Chacune reste muette avec la probabilité $0{,}2$, indépendamment des autres : on multiplie $n$ fois $0{,}2$.

  $P(\text{aucune}) = 0{,}2 \times 0{,}2 \times \dots \times 0{,}2 = 0{,}2^n$, donc $P(\text{au moins une}) = 1 - 0{,}2^n$.

  > **6.b. Démarche.** On cherche le plus petit entier $n$ tel que $1 - 0{,}2^n > 0{,}999$, c’est-à-dire $0{,}2^n < 0{,}001$. On calcule les puissances successives.

  | $n$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- |
  | $0{,}2^n$ | $0{,}2$ | $0{,}04$ | $0{,}008$ | $0{,}0016$ | $0{,}00032$ |

  $0{,}2^4 = 0{,}0016 > 0{,}001$ mais $0{,}2^5 = 0{,}00032 < 0{,}001$. Comme $0{,}2^n$ diminue quand $n$ augmente, il faut au minimum $5$ alarmes.

  **À retenir.** Pour « au moins un », on passe presque toujours par l’événement contraire « aucun ». Si des événements sont indépendants, leurs contraires le sont aussi, et la probabilité qu’ils se réalisent tous est le produit de leurs probabilités.
---
