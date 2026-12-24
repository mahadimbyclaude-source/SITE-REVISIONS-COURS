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

  Les événements $A$ et $B$ sont indépendants, donc

  $$
  \begin{aligned}
  P(A \cap B) &= P(A) \times P(B) \\
  &= 0{,}9 \times 0{,}8 \\
  &= 0{,}72.
  \end{aligned}
  $$

  **Conclusion.** Les deux alarmes se déclenchent avec la probabilité $0{,}72$.

  > **2. Démarche.** Première façon : la formule de la réunion. Seconde façon : le contraire de « au moins une alarme » est « aucune alarme », c’est-à-dire $\overline{A} \cap \overline{B}$. Comme $A$ et $B$ sont indépendants, $\overline{A}$ et $\overline{B}$ le sont aussi.

  **Étape 1 : première façon, avec la réunion.** « Au moins une alarme » est l’événement $A \cup B$ :

  $$
  \begin{aligned}
  P(A \cup B) &= P(A) + P(B) - P(A \cap B) \\
  &= 0{,}9 + 0{,}8 - 0{,}72 \\
  &= 0{,}98.
  \end{aligned}
  $$

  **Étape 2 : seconde façon, avec le contraire.** On a $P(\overline{A}) = 1 - 0{,}9 = 0{,}1$ et $P(\overline{B}) = 1 - 0{,}8 = 0{,}2$ :

  $$
  \begin{aligned}
  P(A \cup B) &= 1 - P(\overline{A} \cap \overline{B}) \\
  &= 1 - 0{,}1 \times 0{,}2 \\
  &= 1 - 0{,}02 \\
  &= 0{,}98.
  \end{aligned}
  $$

  **Conclusion.** Les deux méthodes donnent le même résultat : au moins une alarme se déclenche avec la probabilité $0{,}98$.

  > **3. Démarche.** « Une seule alarme » se produit de deux façons incompatibles : la première seule, ou la seconde seule. On additionne, en utilisant l’indépendance de $A$ et $\overline{B}$, et de $\overline{A}$ et $B$.

  **Étape 1 : les deux cas.**

  - Seule la première se déclenche : $P(A \cap \overline{B}) = 0{,}9 \times 0{,}2 = 0{,}18$.
  - Seule la seconde se déclenche : $P(\overline{A} \cap B) = 0{,}1 \times 0{,}8 = 0{,}08$.

  **Étape 2 : somme.** Ces deux événements sont incompatibles :

  $$
  0{,}18 + 0{,}08 = 0{,}26.
  $$

  **Conclusion.** Une seule des deux alarmes se déclenche avec la probabilité $0{,}26$.

  *Vérification :* « au moins une » regroupe « une seule » et « les deux », et $0{,}26 + 0{,}72 = 0{,}98$.

  > **4. Démarche.** On note $U$ l’événement « une seule alarme se déclenche ». Sachant $U$, « c’est la première » correspond à $A \cap \overline{B}$ : on calcule $P_U(A)$.

  On a $P(U) = 0{,}26$ (question 3). Si une seule alarme s’est déclenchée et que c’est la première, alors la seconde est restée muette : $A \cap U = A \cap \overline{B}$. Donc

  $$
  \begin{aligned}
  P_U(A) &= \frac{P(A \cap U)}{P(U)} \\
  &= \frac{P(A \cap \overline{B})}{P(U)} \\
  &= \frac{0{,}18}{0{,}26} \\
  &= \frac{18}{26} \\
  &= \frac{9}{13}.
  \end{aligned}
  $$

  **Conclusion.** Sachant qu’une seule alarme s’est déclenchée, c’est la première avec la probabilité $\dfrac{9}{13}$, soit environ $0{,}69$.

  > **5. Démarche.** Si les deux alarmes se déclenchent, alors au moins une se déclenche : $(A \cap B) \cap (A \cup B) = A \cap B$.

  $$
  \begin{aligned}
  P_{A \cup B}(A \cap B) &= \frac{P\left((A \cap B) \cap (A \cup B)\right)}{P(A \cup B)} \\
  &= \frac{P(A \cap B)}{P(A \cup B)} \\
  &= \frac{0{,}72}{0{,}98} \\
  &= \frac{72}{98} \\
  &= \frac{36}{49}.
  \end{aligned}
  $$

  **Conclusion.** Sachant qu’au moins une alarme s’est déclenchée, les deux se sont déclenchées avec la probabilité $\dfrac{36}{49}$, soit environ $0{,}73$.

  > **6.a. Démarche.** Comme à la question 2, on passe par le contraire : « aucune des $n$ alarmes ne se déclenche ». Chacune reste muette avec la probabilité $0{,}2$, indépendamment des autres : on multiplie $n$ fois $0{,}2$.

  **Étape 1 : aucune alarme.** Chaque alarme reste muette avec la probabilité $1 - 0{,}8 = 0{,}2$. Les $n$ alarmes sont indépendantes, donc

  $$
  P(\text{aucune}) = \underbrace{0{,}2 \times 0{,}2 \times \cdots \times 0{,}2}_{n \text{ facteurs}} = 0{,}2^n.
  $$

  **Étape 2 : événement contraire.**

  $$
  \begin{aligned}
  P(\text{au moins une}) &= 1 - P(\text{aucune}) \\
  &= 1 - 0{,}2^n.
  \end{aligned}
  $$

  > **6.b. Démarche.** On cherche le plus petit entier $n$ tel que $1 - 0{,}2^n > 0{,}999$, c’est-à-dire $0{,}2^n < 0{,}001$. On calcule les puissances successives.

  **Étape 1 : inéquation.**

  $$
  \begin{aligned}
  & 1 - 0{,}2^n > 0{,}999 \\
  \iff\ & 1 - 0{,}999 > 0{,}2^n \\
  \iff\ & 0{,}2^n < 0{,}001.
  \end{aligned}
  $$

  **Étape 2 : puissances successives.** On multiplie par $0{,}2$ à chaque étape :

  | $n$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- |
  | $0{,}2^n$ | $0{,}2$ | $0{,}04$ | $0{,}008$ | $0{,}0016$ | $0{,}00032$ |

  On a $0{,}2^4 = 0{,}0016 > 0{,}001$, mais $0{,}2^5 = 0{,}00032 < 0{,}001$. Comme $0{,}2^n$ diminue quand $n$ augmente, la condition est vraie pour tous les entiers $n \geq 5$ et pour eux seulement.

  **Conclusion.** Il faut au minimum $5$ alarmes.

  **À retenir.** Pour « au moins un », on passe presque toujours par l’événement contraire « aucun ». Si des événements sont indépendants, leurs contraires le sont aussi, et la probabilité qu’ils se réalisent tous est le produit de leurs probabilités.
---
