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

  Notons $X_i = 1$ si la $i$-ème personne est favorable et $0$ sinon. Les $X_i$ sont indépendantes (tirages assimilés à des tirages avec remise) et suivent la loi de Bernoulli de paramètre $p$. $F_n = \dfrac{X_1 + \dots + X_n}{n}$ est donc la moyenne d’un échantillon : $E(F_n) = p$ et $V(F_n) = \dfrac{p(1 - p)}{n}$.

  > **2. Démarche.** On fait apparaître un carré.

  $\dfrac{1}{4} - p(1 - p) = p^2 - p + \dfrac{1}{4} = \left(p - \dfrac{1}{2}\right)^2 \geq 0$, donc $p(1 - p) \leq \dfrac{1}{4}$ (avec égalité pour $p = \dfrac{1}{2}$).

  > **3. Démarche.** Inégalité de concentration, puis majoration de la variance inconnue.

  $P\big(|F_n - p| \geq \delta\big) \leq \dfrac{p(1 - p)}{n\,\delta^2} \leq \dfrac{1}{4n\,\delta^2}$.

  > **4. Démarche.** On veut $P\big(|F_n - p| < 0,03\big) \geq 0,95$, c’est-à-dire $P\big(|F_n - p| \geq 0,03\big) \leq 0,05$. Il suffit que le majorant soit inférieur ou égal à $0,05$.

  $\dfrac{1}{4n \times 0,0009} \leq 0,05 \iff n \geq \dfrac{1}{4 \times 0,0009 \times 0,05} \approx 5\,555,6$. Il suffit d’interroger $5\,556$ personnes.

  > **5. Démarche.** On résout l’équation en $\delta$ avec $n = 1\,000$.

  $\dfrac{1}{4\,000\,\delta^2} = 0,05 \iff \delta^2 = \dfrac{1}{200} \iff \delta \approx 0,071$. L’inégalité garantit seulement une précision d’environ $7$ points. En réalité, les instituts annoncent environ $3$ points pour $1\,000$ personnes : l’inégalité de Bienaymé-Tchebychev, valable pour toutes les lois, est trop prudente, et des outils plus précis (hors programme) donnent une meilleure précision.

  **À retenir.** Une fréquence observée est la moyenne d’un échantillon de loi de Bernoulli. Avec $p(1 - p) \leq \dfrac{1}{4}$, l’inégalité de concentration donne une taille d’échantillon suffisante, même quand $p$ est inconnu.
---
