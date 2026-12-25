---
titre: Une somme qui s’effondre
type: olympiade
theme: Suites
difficulte: Moyen
duree_estimee: 20
ordre: 8
enonce: |
  On veut calculer sans calculatrice la somme

  $$
  S = \frac{1}{1 \times 2} + \frac{1}{2 \times 3} + \cdots + \frac{1}{99 \times 100}.
  $$

  1. Calculer $\dfrac{1}{1 \times 2} + \dfrac{1}{2 \times 3}$, puis $\dfrac{1}{1 \times 2} + \dfrac{1}{2 \times 3} + \dfrac{1}{3 \times 4}$. Quelle valeur peut-on conjecturer pour $S$ ?
  2. Montrer que, pour tout entier $k \geq 1$, $\dfrac{1}{k} - \dfrac{1}{k + 1} = \dfrac{1}{k(k + 1)}$.
  3. En déduire la valeur exacte de $S$.
  4. Calculer de la même façon

     $$
     T = \frac{1}{1 \times 3} + \frac{1}{3 \times 5} + \cdots + \frac{1}{99 \times 101}.
     $$
indices:
  - |
    Piste générale : remplace chaque terme de la somme par une différence, écris les premiers et les derniers termes, puis regarde ce qui se simplifie.
  - |
    Plus précis : pour la question 4, calcule $\dfrac{1}{k} - \dfrac{1}{k + 2}$. Le résultat n’est pas tout à fait $\dfrac{1}{k(k + 2)}$ : il manque un facteur.
correction: |
  > **1. Démarche.** On calcule les premières sommes sous forme de fractions simplifiées, et on cherche une régularité.

  $$
  \begin{aligned}
  \frac{1}{2} + \frac{1}{6} &= \frac{3}{6} + \frac{1}{6} \\
  &= \frac{2}{3}
  \end{aligned}
  $$

  $$
  \begin{aligned}
  \frac{2}{3} + \frac{1}{12} &= \frac{8}{12} + \frac{1}{12} \\
  &= \frac{3}{4}
  \end{aligned}
  $$

  **Conclusion.** Quand on s’arrête à $\dfrac{1}{3 \times 4}$, on trouve $\dfrac{3}{4}$. On peut conjecturer que $S = \dfrac{99}{100}$.

  > **2. Démarche.** On met les deux fractions au même dénominateur.

  $$
  \begin{aligned}
  \frac{1}{k} - \frac{1}{k + 1} &= \frac{k + 1}{k(k + 1)} - \frac{k}{k(k + 1)} \\
  &= \frac{1}{k(k + 1)}
  \end{aligned}
  $$

  > **3. Démarche.** On remplace chaque terme par une différence. Chaque nombre soustrait est aussitôt rajouté par le terme suivant.

  **Étape 1 : réécrire la somme.**

  $$
  \begin{aligned}
  S = {}& \left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) \\
  & + \cdots + \left(\frac{1}{99} - \frac{1}{100}\right)
  \end{aligned}
  $$

  **Étape 2 : simplifier.** $-\dfrac{1}{2}$ et $+\dfrac{1}{2}$ s’annulent, puis $-\dfrac{1}{3}$ et $+\dfrac{1}{3}$, et ainsi de suite. Il ne reste que le tout premier et le tout dernier nombre.

  **Conclusion.** $S = 1 - \dfrac{1}{100} = \dfrac{99}{100}$ : la conjecture est vraie.

  > **4. Démarche.** On cherche une différence qui ressemble à $\dfrac{1}{k(k + 2)}$, puis on corrige le facteur en trop.

  **Étape 1 : la bonne différence.**

  $$
  \begin{aligned}
  \frac{1}{k} - \frac{1}{k + 2} &= \frac{k + 2 - k}{k(k + 2)} \\
  &= \frac{2}{k(k + 2)}
  \end{aligned}
  $$

  Donc $\dfrac{1}{k(k + 2)} = \dfrac{1}{2}\left(\dfrac{1}{k} - \dfrac{1}{k + 2}\right)$.

  **Étape 2 : la somme.** On met $\dfrac{1}{2}$ en facteur. Les termes $\dfrac{1}{3}$, $\dfrac{1}{5}$, …, $\dfrac{1}{99}$ s’annulent :

  $$
  \begin{aligned}
  T &= \frac{1}{2}\left(1 - \frac{1}{101}\right) \\
  &= \frac{1}{2} \times \frac{100}{101} \\
  &= \frac{50}{101}
  \end{aligned}
  $$

  **Conclusion.** $T = \dfrac{50}{101}$.

  **À retenir.** Une somme dont chaque terme est une différence de deux nombres « qui se suivent » s’effondre : il ne reste que le début et la fin. On parle de somme **télescopique**.
---
