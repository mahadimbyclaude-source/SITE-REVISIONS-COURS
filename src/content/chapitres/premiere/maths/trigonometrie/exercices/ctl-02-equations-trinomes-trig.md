---
titre: Équations et inéquations qui se ramènent à un trinôme
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - trigonometrie
  - second-degre
ordre: 2

enonce: |
  1. Résoudre sur $\interof{-\pi}{\pi}$ l’équation $2\cos^2 x - \cos x - 1 = 0$.
  2. Résoudre sur $\interff{0}{2\pi}$ l’inéquation $2\sin^2 x + \sin x - 1 \leq 0$.
  3. Résoudre sur $\interfo{0}{2\pi}$ l’équation $2\sin^2 x - \cos x - 1 = 0$.

indices:
  - |
    Piste générale : pose $X = \cos x$ (ou $X = \sin x$) et résous le trinôme en $X$. Rappelle-toi que $X \in \interff{-1}{1}$.
  - |
    Pour la question 2 : $2X^2 + X - 1 = (2X - 1)(X + 1)$. Étudie le signe de ce trinôme pour $X = \sin x$.
  - |
    Pour la question 3, remplace $\sin^2 x$ par $1 - \cos^2 x$ pour obtenir une équation en $\cos x$ seulement.

correction: |
  > **1. Démarche.** L’équation contient $\cos^2 x$ et $\cos x$ : on pose $X = \cos x$ pour obtenir une équation du second degré. On n’oublie pas que $-1 \leq X \leq 1$, puis on revient à $x$.

  **Étape 1 : équation en $X$.** $2X^2 - X - 1 = 0$, avec $\Delta = (-1)^2 - 4 \times 2 \times (-1) = 1 + 8 = 9$ et $\sqrt{\Delta} = 3$. Donc

  $$
  \begin{aligned}
  X_1 &= \frac{1 - 3}{2 \times 2} = -\frac{1}{2} \\
  X_2 &= \frac{1 + 3}{2 \times 2} = 1
  \end{aligned}
  $$

  Ces deux valeurs sont dans $\interff{-1}{1}$ : elles sont possibles.

  **Étape 2 : retour à $x$, sur $\interof{-\pi}{\pi}$.**

  - $\cos x = 1$ donne $x = 0$ ;
  - $\cos x = -\dfrac{1}{2} = \cos\dfrac{2\pi}{3}$ donne $x = \dfrac{2\pi}{3}$ ou $x = -\dfrac{2\pi}{3}$.

  **Conclusion.** $S = \left\{-\dfrac{2\pi}{3}\,;\,0\,;\,\dfrac{2\pi}{3}\right\}$.

  > **2. Démarche.** On pose $X = \sin x$, on étudie le signe du trinôme en $X$, puis on traduit la condition sur $X$ en une condition sur $x$ avec le cercle.

  **Étape 1 : racines du trinôme.** Pour $2X^2 + X - 1$, $\Delta = 1^2 - 4 \times 2 \times (-1) = 9$, donc les racines sont

  $$
  \begin{aligned}
  X_1 &= \frac{-1 - 3}{4} = -1 \\
  X_2 &= \frac{-1 + 3}{4} = \frac{1}{2}
  \end{aligned}
  $$

  **Étape 2 : condition sur $X$.** Le coefficient de $X^2$ est positif : le trinôme est négatif ou nul entre ses racines, donc pour $-1 \leq X \leq \dfrac{1}{2}$.

  **Étape 3 : retour à $x$.** La condition $-1 \leq \sin x$ est toujours vraie. Il reste $\sin x \leq \dfrac{1}{2}$. Sur $\interff{0}{2\pi}$, $\sin x = \dfrac{1}{2}$ pour $x = \dfrac{\pi}{6}$ et $x = \dfrac{5\pi}{6}$. Entre ces deux valeurs, le point est au-dessus de la droite $y = \dfrac{1}{2}$ : on garde donc le reste du cercle.

  **Conclusion.** $S = \interff{0}{\dfrac{\pi}{6}} \cup \interff{\dfrac{5\pi}{6}}{2\pi}$.

  > **3. Démarche.** L’équation mélange sinus et cosinus. On remplace $\sin^2 x$ par $1 - \cos^2 x$ pour n’avoir plus que des cosinus.

  **Étape 1 : tout en cosinus.**

  $$
  \begin{aligned}
  & 2\sin^2 x - \cos x - 1 = 0 \\
  \iff\ & 2(1 - \cos^2 x) - \cos x - 1 = 0 \\
  \iff\ & -2\cos^2 x - \cos x + 1 = 0 \\
  \iff\ & 2\cos^2 x + \cos x - 1 = 0.
  \end{aligned}
  $$

  **Étape 2 : équation en $X = \cos x$.** On retrouve le trinôme $2X^2 + X - 1$ de la question 2, dont les racines sont $-1$ et $\dfrac{1}{2}$.

  **Étape 3 : retour à $x$, sur $\interfo{0}{2\pi}$.**

  - $\cos x = -1$ donne $x = \pi$ ;
  - $\cos x = \dfrac{1}{2} = \cos\dfrac{\pi}{3}$ donne $x = \dfrac{\pi}{3}$ ou, à $2\pi$ près, $x = -\dfrac{\pi}{3}$, c’est-à-dire $x = -\dfrac{\pi}{3} + 2\pi = \dfrac{5\pi}{3}$.

  **Conclusion.** $S = \left\{\dfrac{\pi}{3}\,;\,\pi\,;\,\dfrac{5\pi}{3}\right\}$.

  **À retenir.** Quand on pose $X = \cos x$ ou $X = \sin x$, les valeurs de $X$ en dehors de $\interff{-1}{1}$ sont à rejeter. S’il y a du sinus et du cosinus, on remplace celui qui est **au carré** avec $\cos^2 x + \sin^2 x = 1$.
---
