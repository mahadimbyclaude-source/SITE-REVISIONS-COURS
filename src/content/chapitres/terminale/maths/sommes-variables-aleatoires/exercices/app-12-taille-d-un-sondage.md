---
titre: Combien de personnes interroger ?
type: application
notion: Concentration et loi des grands nombres
difficulte: Moyen
ordre: 12

enonce: |
  Un institut veut estimer la proportion $p$ (inconnue) d’électeurs favorables à un projet. Il interroge $n$ personnes choisies au hasard dans une très grande population (on assimile ce choix à des tirages avec remise) et calcule la fréquence $F_n$ de personnes favorables dans l’échantillon.

  1. Justifier que $F_n$ est la moyenne d’un échantillon de taille $n$ d’une loi de Bernoulli dont on précisera le paramètre. En déduire $E(F_n)$ et $V(F_n)$ en fonction de $p$ et de $n$.
  2. Montrer que, pour tout réel $p \in \interff{0}{1}$, $p(1 - p) \leq \dfrac{1}{4}$.
  3. En déduire que, pour tout $\delta > 0$, $P\big(|F_n - p| \geq \delta\big) \leq \dfrac{1}{4n\,\delta^2}$.
  4. Combien de personnes faut-il interroger pour être sûr que la fréquence observée s’écarte de $p$ de moins de $0,03$ avec une probabilité d’au moins $0,95$ ?
  5. Les sondages réels interrogent souvent $1\,000$ personnes. Quelle précision $\delta$ l’inégalité garantit-elle alors, avec une probabilité d’au moins $0,95$ ?

indices:
  - |
    Interroger une personne est une épreuve de Bernoulli de succès « favorable », de paramètre $p$. Pour la question 2, $\dfrac{1}{4} - p(1 - p) = \left(p - \dfrac{1}{2}\right)^2$.
  - |
    Question 4 : il suffit que $\dfrac{1}{4n\,\delta^2} \leq 0,05$ avec $\delta = 0,03$. Question 5 : résous $\dfrac{1}{4 \times 1\,000 \times \delta^2} = 0,05$.

correction: |
  > **1. Démarche.** Chaque personne interrogée donne une variable de Bernoulli ; la fréquence est leur moyenne.

  **Étape 1 : variables de Bernoulli.** On note $X_i = 1$ si la $i$-ème personne est favorable au projet, et $X_i = 0$ sinon. Chaque $X_i$ suit la loi de Bernoulli de paramètre $p$. Elles sont indépendantes, car les tirages sont assimilés à des tirages avec remise.

  **Étape 2 : fréquence.** $F_n = \dfrac{X_1 + \dots + X_n}{n}$ : c’est la moyenne d’un échantillon de taille $n$ de cette loi.

  **Conclusion.** $E(F_n) = p$ et $V(F_n) = \dfrac{p(1 - p)}{n}$.

  > **2. Démarche.** On fait apparaître un carré.

  On étudie la différence et on reconnaît une identité remarquable :

  $$
  \begin{aligned}
  \frac{1}{4} - p(1 - p) &= p^2 - p + \frac{1}{4} \\
  &= \left(p - \frac{1}{2}\right)^2 \\
  &\geq 0.
  \end{aligned}
  $$

  **Conclusion.** Pour tout $p \in \interff{0}{1}$, $p(1 - p) \leq \dfrac{1}{4}$, avec égalité pour $p = \dfrac{1}{2}$.

  > **3. Démarche.** Inégalité de concentration, puis majoration de la variance inconnue.

  **Étape 1 : inégalité de concentration.** La variance de la loi de Bernoulli est $p(1 - p)$ :

  $$
  P\big(|F_n - p| \geq \delta\big) \leq \frac{p(1 - p)}{n\,\delta^2}.
  $$

  **Étape 2 : majoration de la variance.** $p$ est inconnu, mais $p(1 - p) \leq \dfrac{1}{4}$ :

  $$
  P\big(|F_n - p| \geq \delta\big) \leq \frac{1}{4n\,\delta^2}.
  $$

  > **4. Démarche.** On veut $P\big(|F_n - p| < 0{,}03\big) \geq 0{,}95$, c’est-à-dire $P\big(|F_n - p| \geq 0{,}03\big) \leq 0{,}05$. Il suffit que le majorant soit inférieur ou égal à $0{,}05$.

  **Étape 1 : traduction.** On veut $P\big(|F_n - p| < 0{,}03\big) \geq 0{,}95$, c’est-à-dire $P\big(|F_n - p| \geq 0{,}03\big) \leq 0{,}05$.

  **Étape 2 : condition suffisante.** $0{,}03^2 = 0{,}0009$ :

  $$
  \begin{aligned}
  & \frac{1}{4n \times 0{,}0009} \leq 0{,}05 \\
  \iff\ & n \geq \frac{1}{4 \times 0{,}0009 \times 0{,}05} \\
  \iff\ & n \geq \frac{1}{0{,}00018}.
  \end{aligned}
  $$

  Or $\dfrac{1}{0{,}00018} \approx 5\,555{,}6$.

  **Conclusion.** Il suffit d’interroger $5\,556$ personnes.

  > **5. Démarche.** On résout l’équation en $\delta$ avec $n = 1\,000$.

  **Étape 1 : équation.** Avec $n = 1\,000$ :

  $$
  \begin{aligned}
  & \frac{1}{4\,000\,\delta^2} = 0{,}05 \\
  \iff\ & \delta^2 = \frac{1}{4\,000 \times 0{,}05} \\
  \iff\ & \delta^2 = \frac{1}{200} \\
  \iff\ & \delta = \frac{1}{\sqrt{200}}.
  \end{aligned}
  $$

  Donc $\delta \approx 0{,}071$.

  **Conclusion.** L’inégalité garantit seulement une précision d’environ $7$ points. En réalité, les instituts annoncent environ $3$ points pour $1\,000$ personnes : l’inégalité de Bienaymé-Tchebychev, valable pour toutes les lois, est très prudente. Des outils plus précis (hors programme) donnent une meilleure précision.

  **À retenir.** Une fréquence observée est la moyenne d’un échantillon de loi de Bernoulli. Avec $p(1 - p) \leq \dfrac{1}{4}$, l’inégalité de concentration donne une taille d’échantillon suffisante, même quand $p$ est inconnu.
---
