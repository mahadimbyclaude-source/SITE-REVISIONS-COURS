---
titre: Le refroidissement d’une boisson
type: application
notion: "Équation $y' = ay + b$"
difficulte: Moyen
ordre: 8

enonce: |
  Une boisson à $80$ °C est posée dans une pièce à $20$ °C. D’après la loi de Newton, sa température $\theta(t)$ (en °C, $t$ en minutes) vérifie, pour un réel $k > 0$ :

  $$
  \theta'(t) = -k\big(\theta(t) - 20\big), \qquad \theta(0) = 80.
  $$

  1. Montrer que $\theta(t) = 20 + 60\,\mathrm{e}^{-kt}$.
  2. Au bout de $5$ minutes, la boisson est à $60$ °C. Montrer que $k = \dfrac{1}{5}\ln\left(\dfrac{3}{2}\right)$, et en donner une valeur approchée.
  3. Au bout de combien de minutes la boisson sera-t-elle à $30$ °C ?
  4. Déterminer la limite de $\theta(t)$ quand $t$ tend vers $+\infty$, et interpréter.

indices:
  - |
    Développe : $\theta' = -k\theta + 20k$. C’est une équation $y' = ay + b$ avec $a = -k$ et $b = 20k$ ; sa solution constante est $-\dfrac{b}{a} = 20$.
  - |
    Pour les questions 2 et 3, isole l’exponentielle, puis applique $\ln$.

correction: |
  > **1. Démarche.** On reconnaît une équation $y' = ay + b$ en développant. On écrit ses solutions, puis on fixe la constante avec la condition initiale.

  **Étape 1 : forme $y' = ay + b$.** On développe : $\theta'(t) = -k\,\theta(t) + 20k$, donc $a = -k$ et $b = 20k$.

  **Étape 2 : toutes les solutions.** La solution constante est $-\dfrac{b}{a} = \dfrac{20k}{k} = 20$. Les solutions sont $t \mapsto C\mathrm{e}^{-kt} + 20$, avec $C \in \R$.

  **Étape 3 : condition initiale.** $\theta(0) = 80$ donne $C + 20 = 80$, donc $C = 60$.

  **Conclusion.** $\theta(t) = 20 + 60\,\mathrm{e}^{-kt}$.

  > **2. Démarche.** On traduit la donnée « $\theta(5) = 60$ » par une équation d’inconnue $k$. On isole l’exponentielle, puis on applique $\ln$.

  **Étape 1 : équation d’inconnue $k$.** On sait que $\theta(5) = 60$ :

  $$
  \begin{aligned}
  & 20 + 60\,\mathrm{e}^{-5k} = 60 \\
  \iff\ & 60\,\mathrm{e}^{-5k} = 40 \\
  \iff\ & \mathrm{e}^{-5k} = \frac{2}{3} \\
  \iff\ & -5k = \ln\left(\frac{2}{3}\right) \\
  \iff\ & k = -\frac{1}{5}\ln\left(\frac{2}{3}\right).
  \end{aligned}
  $$

  **Étape 2 : simplification.** $-\ln\left(\dfrac{2}{3}\right) = \ln\left(\dfrac{3}{2}\right)$.

  **Conclusion.** $k = \dfrac{1}{5}\ln\left(\dfrac{3}{2}\right) \approx 0{,}0811$.

  > **3. Démarche.** On résout $\theta(t) = 30$ de la même façon, en gardant la valeur exacte de $k$ jusqu’au bout.

  **Étape 1 : équation d’inconnue $t$.**

  $$
  \begin{aligned}
  & 20 + 60\,\mathrm{e}^{-kt} = 30 \\
  \iff\ & 60\,\mathrm{e}^{-kt} = 10 \\
  \iff\ & \mathrm{e}^{-kt} = \frac{1}{6} \\
  \iff\ & -kt = -\ln 6 \\
  \iff\ & t = \frac{\ln 6}{k}.
  \end{aligned}
  $$

  **Étape 2 : valeur de $t$.** On remplace $k$ par sa valeur exacte :

  $$
  t = \frac{5\ln 6}{\ln\left(\frac{3}{2}\right)} \approx 22{,}1.
  $$

  **Conclusion.** La boisson sera à $30$ °C au bout d’environ $22$ minutes.

  > **4. Démarche.** Comme $k > 0$, l’exponentielle $\mathrm{e}^{-kt}$ tend vers $0$ : on applique les opérations sur les limites.

  **Étape 1 : limite de l’exponentielle.** $k > 0$, donc $-kt$ tend vers $-\infty$ et $\mathrm{e}^{-kt}$ tend vers $0$.

  **Étape 2 : limite de $\theta$.** $60\,\mathrm{e}^{-kt}$ tend vers $0$, donc $\theta(t)$ tend vers $20$.

  **Conclusion.** $\lim\limits_{t \to +\infty} \theta(t) = 20$ : la boisson se rapproche de la température de la pièce. Elle ne descend jamais en dessous, car $60\,\mathrm{e}^{-kt} > 0$.

  **À retenir.** La loi de Newton $\theta' = -k(\theta - T)$ est une équation $y' = ay + b$ dont la solution constante est la température ambiante $T$. Une donnée supplémentaire (ici $\theta(5)$) permet de trouver le paramètre $k$ avec $\ln$.
---
