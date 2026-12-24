---
titre: Une suite définie par un cosinus
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - trigonometrie
  - suites
ordre: 4

enonce: |
  On définit la suite $(u_n)$ par $u_n = \cos\left(\dfrac{n\pi}{3}\right)$ pour tout $n \in \N$.

  1. Calculer $u_0, u_1, u_2, u_3, u_4, u_5$.
  2. Montrer que $u_{n+6} = u_n$ pour tout $n \in \N$.
  3. La suite $(u_n)$ est-elle arithmétique ? géométrique ? monotone ?
  4. En déduire $u_{2024}$.
  5. Calculer $u_0 + u_1 + \cdots + u_5$ puis $u_0 + u_1 + \cdots + u_{2024}$.

indices:
  - |
    Piste générale : utilise les valeurs remarquables et les angles associés pour $\cos\dfrac{n\pi}{3}$.
  - |
    Pour la question 2 : $\dfrac{(n+6)\pi}{3} = \dfrac{n\pi}{3} + 2\pi$.
  - |
    Pour la question 5, découpe la somme en paquets de $6$ termes consécutifs : $2025 = 6 \times 337 + 3$.

correction: |
  > **1. Démarche.** On remplace $n$ par $0$, $1$, …, $5$ et on utilise les angles associés.

  $$
  \begin{aligned}
  u_0 &= \cos 0 = 1 \\
  u_1 &= \cos\frac{\pi}{3} = \frac{1}{2} \\
  u_2 &= \cos\frac{2\pi}{3} = -\frac{1}{2} \\
  u_3 &= \cos\pi = -1 \\
  u_4 &= \cos\frac{4\pi}{3} = -\frac{1}{2} \\
  u_5 &= \cos\frac{5\pi}{3} = \frac{1}{2}
  \end{aligned}
  $$

  On fait ainsi le tour du cercle en $6$ étapes de $\dfrac{\pi}{3}$.

  > **2. Démarche.** On remplace $n$ par $n + 6$ et on fait apparaître un tour complet.

  Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  u_{n+6} &= \cos\left(\frac{(n + 6)\pi}{3}\right) \\
  &= \cos\left(\frac{n\pi}{3} + \frac{6\pi}{3}\right) \\
  &= \cos\left(\frac{n\pi}{3} + 2\pi\right) \\
  &= \cos\left(\frac{n\pi}{3}\right) = u_n.
  \end{aligned}
  $$

  **Conclusion.** Les termes se répètent tous les $6$ rangs.

  > **3. Démarche.** Pour prouver qu’une suite n’a pas une propriété, un contre-exemple suffit : on compare des différences, puis des quotients, puis des termes.

  - **Arithmétique ?** $u_1 - u_0 = -\dfrac{1}{2}$ et $u_2 - u_1 = -1$ : les différences ne sont pas égales, donc non.
  - **Géométrique ?** $\dfrac{u_1}{u_0} = \dfrac{1}{2}$ et $\dfrac{u_2}{u_1} = -1$ : les quotients ne sont pas égaux, donc non.
  - **Monotone ?** $u_1 < u_0$, mais $u_4 > u_3$ : la suite n’est ni croissante ni décroissante, donc non.

  **Conclusion.** La suite n’est ni arithmétique, ni géométrique, ni monotone.

  > **4. Démarche.** Comme les termes se répètent tous les $6$ rangs, seul compte le **reste** de la division de $2\,024$ par $6$.

  $2\,024 = 6 \times 337 + 2$, car $6 \times 337 = 2\,022$. En retirant $337$ fois $6$, on arrive au rang $2$ :

  $$
  u_{2024} = u_2 = -\frac{1}{2}.
  $$

  > **5. Démarche.** On calcule la somme sur une période, puis on découpe la grande somme en groupes de $6$ termes.

  **Étape 1 : somme sur une période.**

  $$
  \begin{aligned}
  & u_0 + u_1 + \cdots + u_5 \\
  =\ & 1 + \frac{1}{2} - \frac{1}{2} - 1 - \frac{1}{2} + \frac{1}{2} \\
  =\ & 0.
  \end{aligned}
  $$

  **Étape 2 : nombre de termes.** De $u_0$ à $u_{2024}$, il y a $2\,025$ termes, et $2\,025 = 6 \times 337 + 3$. On forme donc $337$ groupes de $6$ termes, et il reste $3$ termes.

  **Étape 3 : somme.** D’après la question 2, chaque groupe a pour somme $0$. Les trois derniers termes sont $u_{2022}$, $u_{2023}$ et $u_{2024}$, égaux à $u_0$, $u_1$ et $u_2$ :

  $$
  \begin{aligned}
  u_0 + \cdots + u_{2024} &= 337 \times 0 + 1 + \frac{1}{2} - \frac{1}{2} \\
  &= 1.
  \end{aligned}
  $$

  **Conclusion.** $u_0 + u_1 + \cdots + u_{2024} = 1$.

  **À retenir.** Pour une suite périodique, un grand rang se ramène à un petit rang avec une division euclidienne : seul le reste compte. Attention à compter le terme $u_0$ dans le nombre de termes.
---
