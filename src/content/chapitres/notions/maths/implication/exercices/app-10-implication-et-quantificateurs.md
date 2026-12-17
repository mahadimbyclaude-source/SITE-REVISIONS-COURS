---
titre: Implication et quantificateurs
type: application
notion: Implication
difficulte: Moyen
ordre: 10

enonce: |
  Une fonction $f$ définie sur $\R$ est **croissante** sur $\R$ si $\forall a \in \R,\ \forall b \in \R,\ a \leq b \Rightarrow f(a) \leq f(b)$.

  1. Écrire avec des quantificateurs « $f$ n’est pas croissante sur $\R$ ».
  2. Montrer que la fonction carré n’est pas croissante sur $\R$.
  3. Montrer que la fonction $g$ définie par $g(x) = 2x + 1$ est croissante sur $\R$.
  4. On considère les propositions $(A)$ : $\forall x \in \R,\ x > 2 \Rightarrow x^2 > 4$ et $(B)$ : $\forall x \in \R,\ x^2 > 4 \Rightarrow x > 2$.
     - **a.** Écrire la négation de $(B)$, et montrer que $(B)$ est fausse.
     - **b.** Montrer que $(A)$ est vraie.

indices:
  - |
    La négation de $\forall x,\ P(x) \Rightarrow Q(x)$ est $\exists x,\ P(x) \text{ et } \text{non}\big(Q(x)\big)$. Ici, il y a deux variables $a$ et $b$.
  - |
    Question 2 : cherche $a \leq b$ avec $a^2 > b^2$ ; prends $a$ négatif. Question 4.b : si $x > 2$, alors $x > 0$ ; multiplie l’inégalité $x > 2$ par $x$.

correction: |
  > **1. Démarche.** On échange les quantificateurs et on nie l’implication : « $P$ et $\text{non}(Q)$ ».

  $\exists a \in \R,\ \exists b \in \R,\ a \leq b \text{ et } f(a) > f(b)$.

  > **2. Démarche.** On cherche deux réels $a \leq b$ dont les carrés sont rangés dans l’autre sens.

  Avec $a = -2$ et $b = 1$ : $a \leq b$, mais $a^2 = 4 > 1 = b^2$. La fonction carré n’est pas croissante sur $\R$.

  > **3. Démarche.** On fixe $a \leq b$ quelconques et on compare $g(a)$ et $g(b)$.

  Soient $a$ et $b$ deux réels tels que $a \leq b$. Alors $2a \leq 2b$ (on multiplie par $2 > 0$), puis $2a + 1 \leq 2b + 1$, soit $g(a) \leq g(b)$.

  > **4.a. Démarche.** La négation d’une implication « pour tout » est l’existence d’un contre-exemple.

  Négation de $(B)$ : $\exists x \in \R,\ x^2 > 4 \text{ et } x \leq 2$. Elle est vraie avec $x = -3$ : $9 > 4$ et $-3 \leq 2$. Donc $(B)$ est fausse.

  > **4.b. Démarche.** On suppose $x > 2$ et on en déduit $x^2 > 4$.

  Soit $x$ un réel tel que $x > 2$. Alors $x > 0$, et en multipliant $x > 2$ par $x > 0$ : $x^2 > 2x$. Comme $2x > 4$, on obtient $x^2 > 4$.

  **À retenir.** Pour réfuter « pour tout $x$, si $P(x)$ alors $Q(x)$ », on cherche un $x$ qui vérifie $P(x)$ mais pas $Q(x)$.
---
