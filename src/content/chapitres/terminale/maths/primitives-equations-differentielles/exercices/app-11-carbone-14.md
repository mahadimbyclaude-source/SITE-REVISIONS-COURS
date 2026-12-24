---
titre: Datation au carbone 14
type: application
notion: Modélisation
difficulte: Moyen
ordre: 11

enonce: |
  Dans un organisme mort, le nombre $N(t)$ d’atomes de carbone 14 ($t$ en années) vérifie l’équation $N' = -\lambda N$, où $\lambda > 0$ est une constante. On note $N_0 = N(0)$ le nombre d’atomes au moment de la mort.

  1. Exprimer $N(t)$ en fonction de $N_0$, $\lambda$ et $t$.
  2. La demi-vie du carbone 14, c’est-à-dire la durée au bout de laquelle la moitié des atomes a disparu, vaut $5730$ ans. Montrer que $\lambda = \dfrac{\ln 2}{5730}$.
  3. Un fossile contient encore $30\,\%$ du carbone 14 initial. Estimer son âge.
  4. Au-delà de quel âge reste-t-il moins de $1\,\%$ du carbone 14 initial ?

indices:
  - |
    Les solutions de $y' = ay$ sont $C\mathrm{e}^{at}$, et la condition $N(0) = N_0$ donne $C$. La demi-vie $T$ vérifie $N(T) = \dfrac{N_0}{2}$.
  - |
    Pour les questions 3 et 4, résous $\mathrm{e}^{-\lambda t} = 0,3$ et $\mathrm{e}^{-\lambda t} < 0,01$ avec $\ln$.

correction: |
  > **1. Démarche.** On reconnaît l’équation $y' = ay$ avec $a = -\lambda$. La condition initiale fixe la constante.

  **Étape 1 : toutes les solutions.** C’est une équation $y' = ay$ avec $a = -\lambda$ : les solutions sont $t \mapsto C\mathrm{e}^{-\lambda t}$, avec $C \in \R$.

  **Étape 2 : condition initiale.** $N(0) = C\mathrm{e}^0 = C$, donc $C = N_0$.

  **Conclusion.** $N(t) = N_0\,\mathrm{e}^{-\lambda t}$.

  > **2. Démarche.** On traduit la définition de la demi-vie par l’équation $N(5730) = \dfrac{N_0}{2}$, et on la résout en $\lambda$ avec $\ln$.

  **Étape 1 : traduction.** Au bout de $5\,730$ ans, il reste la moitié des atomes : $N(5\,730) = \dfrac{N_0}{2}$.

  **Étape 2 : résolution.** On divise par $N_0 > 0$ :

  $$
  \begin{aligned}
  & N_0\,\mathrm{e}^{-5\,730\lambda} = \frac{N_0}{2} \\
  \iff\ & \mathrm{e}^{-5\,730\lambda} = \frac{1}{2} \\
  \iff\ & -5\,730\lambda = -\ln 2 \\
  \iff\ & \lambda = \frac{\ln 2}{5\,730}.
  \end{aligned}
  $$

  **Conclusion.** $\lambda = \dfrac{\ln 2}{5\,730} \approx 1{,}21 \times 10^{-4}$ par an.

  > **3. Démarche.** « Il reste $30\,\%$ » se traduit par $N(t) = 0{,}3\,N_0$. On simplifie par $N_0$, puis on applique $\ln$.

  **Étape 1 : traduction.** Il reste $30\,\%$ du carbone 14 : $N(t) = 0{,}3\,N_0$.

  **Étape 2 : résolution.**

  $$
  \begin{aligned}
  \mathrm{e}^{-\lambda t} = 0{,}3 &\iff -\lambda t = \ln 0{,}3 \\
  &\iff t = -\frac{\ln 0{,}3}{\lambda}.
  \end{aligned}
  $$

  **Étape 3 : valeur approchée.** On remplace $\lambda$ par sa valeur exacte :

  $$
  t = -\frac{5\,730\,\ln 0{,}3}{\ln 2} \approx 9\,953.
  $$

  **Conclusion.** Le fossile a environ $10\,000$ ans.

  > **4. Démarche.** On résout une inéquation de la même façon. En divisant par $-\lambda < 0$, on change le sens de l’inégalité.

  **Étape 1 : inéquation.** On cherche $t$ tel que $N(t) < 0{,}01\,N_0$ :

  $$
  \begin{aligned}
  \mathrm{e}^{-\lambda t} < 0{,}01 &\iff -\lambda t < \ln 0{,}01 \\
  &\iff t > -\frac{\ln 0{,}01}{\lambda}.
  \end{aligned}
  $$

  À la dernière ligne, on a divisé par $-\lambda < 0$ : le sens change.

  **Étape 2 : valeur approchée.** $-\ln 0{,}01 = \ln 100$, donc :

  $$
  -\frac{\ln 0{,}01}{\lambda} = \frac{5\,730\,\ln 100}{\ln 2} \approx 38\,069.
  $$

  **Conclusion.** Au-delà d’environ $38\,000$ ans, il reste moins de $1\,\%$ du carbone 14 : cette méthode ne permet pas de dater des objets beaucoup plus anciens.

  **À retenir.** La décroissance radioactive suit l’équation $N' = -\lambda N$, dont les solutions sont $N_0\mathrm{e}^{-\lambda t}$. La demi-vie $T$ et la constante sont liées par $\lambda T = \ln 2$. Les durées se calculent en résolvant des équations exponentielles avec $\ln$.
---
