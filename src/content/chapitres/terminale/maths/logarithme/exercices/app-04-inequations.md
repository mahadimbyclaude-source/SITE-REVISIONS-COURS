---
titre: Résoudre des inéquations et étudier un signe
type: application
notion: Équations et inéquations
difficulte: Moyen
ordre: 4

enonce: |
  1. Résoudre dans $\R$ les inéquations suivantes.
     1. $\mathrm{e}^x > 4$
     2. $\ln(3 - x) \geq 0$
     3. $\ln x > \ln(4 - x)$
     4. $1 - 2\,\mathrm{e}^{-x} \geq 0$
  2. Étudier le signe de $f(x) = (x - 2)\ln x$ sur $\interoo{0}{+\infty}$.

indices:
  - |
    Les fonctions $\ln$ et $\exp$ sont strictement croissantes : elles conservent le sens des inégalités. Écris $0 = \ln 1$ pour comparer un logarithme à $0$.
  - |
    Pour la question 2, fais un tableau de signes : $\ln x$ change de signe en $1$, et $x - 2$ en $2$.

correction: |
  > **1.a. Démarche.** On applique $\ln$ aux deux membres. Comme $\ln$ est strictement croissante, le sens de l’inégalité est conservé.

  $$
  \mathrm{e}^x > 4 \iff x > \ln 4.
  $$

  On peut simplifier : $\ln 4 = \ln\left(2^2\right) = 2\ln 2$.

  **Conclusion.** L’ensemble des solutions est $\interoo{2\ln 2}{+\infty}$.

  > **1.b. Démarche.** On cherche d’abord l’ensemble de définition, puis on écrit $0$ comme un logarithme ($0 = \ln 1$) pour comparer deux logarithmes.

  **Étape 1 : ensemble de définition.** Il faut $3 - x > 0$, soit $x < 3$.

  **Étape 2 : résolution.** Pour $x < 3$ :

  $$
  \begin{aligned}
  \ln(3 - x) \geq 0 &\iff \ln(3 - x) \geq \ln 1 \\
  &\iff 3 - x \geq 1 \\
  &\iff x \leq 2.
  \end{aligned}
  $$

  **Étape 3 : les deux conditions.** Si $x \leq 2$, alors $x < 3$ est automatiquement vrai.

  **Conclusion.** L’ensemble des solutions est $\interof{-\infty}{2}$.

  > **1.c. Démarche.** Deux logarithmes, donc deux conditions. Sur l’ensemble de définition, comparer les logarithmes revient à comparer les nombres.

  **Étape 1 : ensemble de définition.** Il faut $x > 0$ et $4 - x > 0$, soit $0 < x < 4$.

  **Étape 2 : résolution.** Pour $x \in \interoo{0}{4}$, $\ln$ étant strictement croissante :

  $$
  \begin{aligned}
  \ln x > \ln(4 - x) &\iff x > 4 - x \\
  &\iff 2x > 4 \\
  &\iff x > 2.
  \end{aligned}
  $$

  **Étape 3 : les deux conditions.** Il faut à la fois $0 < x < 4$ et $x > 2$.

  **Conclusion.** L’ensemble des solutions est $\interoo{2}{4}$.

  > **1.d. Démarche.** On isole l’exponentielle, puis on applique $\ln$. Attention au signe $-$ devant $x$ : on change le sens en multipliant par $-1$.

  $$
  \begin{aligned}
  1 - 2\,\mathrm{e}^{-x} \geq 0 &\iff 2\,\mathrm{e}^{-x} \leq 1 \\
  &\iff \mathrm{e}^{-x} \leq \frac{1}{2} \\
  &\iff -x \leq \ln\left(\frac{1}{2}\right) \\
  &\iff -x \leq -\ln 2 \\
  &\iff x \geq \ln 2.
  \end{aligned}
  $$

  À la dernière ligne, on a multiplié par $-1$ : le sens change.

  **Conclusion.** L’ensemble des solutions est $\interfo{\ln 2}{+\infty}$.

  > **2. Démarche.** $f(x)$ est un produit : on étudie le signe de chaque facteur, puis on applique la règle des signes dans un tableau. Le signe de $\ln x$ est à connaître : négatif avant $1$, positif après.

  - $\ln x < 0$ sur $\interoo{0}{1}$, $\ln 1 = 0$, et $\ln x > 0$ sur $\interoo{1}{+\infty}$.
  - $x - 2 < 0$ pour $x < 2$, et $x - 2 > 0$ pour $x > 2$.

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & 0 & & 1 & & 2 & & +\infty \\
  \hline
  \ln x & \| & - & 0 & + & & + & \\
  \hline
  x - 2 & \| & - & & - & 0 & + & \\
  \hline
  f(x) & \| & + & 0 & - & 0 & + & \\
  \hline
  \end{array}
  $$

  Ainsi $f(x) > 0$ sur $\interoo{0}{1}$ et sur $\interoo{2}{+\infty}$, $f(x) < 0$ sur $\interoo{1}{2}$, et $f$ s’annule en $1$ et en $2$.

  **À retenir.** $\ln$ et $\exp$ sont strictement croissantes : on peut les appliquer aux deux membres d’une inégalité sans en changer le sens. Pour comparer un logarithme à $0$, on écrit $0 = \ln 1$. Le signe de $\ln x$ (négatif sur $\interoo{0}{1}$, positif après) sert dans presque tous les tableaux de signes.
---
