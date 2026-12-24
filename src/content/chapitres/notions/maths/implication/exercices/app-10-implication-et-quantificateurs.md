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

  Les deux $\forall$ deviennent des $\exists$. La négation de « $P \Rightarrow Q$ » est « $P$ et $\text{non}(Q)$ ».

  **Conclusion.** $\exists a \in \R,\ \exists b \in \R,\ a \leq b \text{ et } f(a) > f(b)$.

  > **2. Démarche.** On cherche deux réels $a \leq b$ dont les carrés sont rangés dans l’autre sens.

  **Étape 1 : contre-exemple.** On choisit $a = -2$ et $b = 1$. On a bien $a \leq b$. Mais $a^2 = 4$ et $b^2 = 1$, donc $a^2 > b^2$.

  **Conclusion.** La fonction carré n’est pas croissante sur $\R$.

  > **3. Démarche.** On fixe $a \leq b$ quelconques et on compare $g(a)$ et $g(b)$.

  Soient $a$ et $b$ deux réels quelconques tels que $a \leq b$. On multiplie par $2 > 0$, puis on ajoute $1$ :

  $$
  \begin{aligned}
  a &\leq b \\
  2a &\leq 2b \\
  2a + 1 &\leq 2b + 1
  \end{aligned}
  $$

  Donc $g(a) \leq g(b)$.

  **Conclusion.** $g$ est croissante sur $\R$.

  > **4.a. Démarche.** La négation d’une implication « pour tout » est l’existence d’un contre-exemple.

  **Étape 1 : négation.** $\exists x \in \R,\ x^2 > 4 \text{ et } x \leq 2$.

  **Étape 2 : exemple.** Pour $x = -3$, $x^2 = 9 > 4$ et $-3 \leq 2$ : la négation est vraie.

  **Conclusion.** $(B)$ est fausse.

  > **4.b. Démarche.** On suppose $x > 2$ et on en déduit $x^2 > 4$.

  Soit $x$ un réel quelconque tel que $x > 2$. Alors $x > 0$. On multiplie $x > 2$ par $x$ : $x^2 > 2x$. On multiplie $x > 2$ par $2$ : $2x > 4$. Donc :

  $$
  x^2 > 2x > 4.
  $$

  **Conclusion.** Pour tout réel $x$, $x > 2 \Rightarrow x^2 > 4$ : $(A)$ est vraie.

  **À retenir.** Pour réfuter « pour tout $x$, si $P(x)$ alors $Q(x)$ », on cherche un $x$ qui vérifie $P(x)$ mais pas $Q(x)$.
---
