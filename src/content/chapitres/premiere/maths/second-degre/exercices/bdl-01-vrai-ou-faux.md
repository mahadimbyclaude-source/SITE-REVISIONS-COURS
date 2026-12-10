---
titre: Vrai ou faux sur les quatre chapitres
type: bordel
difficulte: Moyen
duree_estimee: 25
chapitres_mobilises:
  - second-degre
  - derivation
  - suites
  - variables-aleatoires
ordre: 1

enonce: |
  Pour chaque affirmation, dire si elle est vraie ou fausse, puis justifier. Une réponse sans justification ne rapporte aucun point. Pour montrer qu’une affirmation est fausse, un contre-exemple suffit.

  1. Le trinôme $2x^2 - 3x + 5$ est strictement positif pour tout réel $x$.
  2. Pour tout réel $m$, l’équation $x^2 + mx + 1 = 0$ admet deux solutions distinctes.
  3. Si $f(x) = x^2$, alors pour tout réel $h \neq 0$, le taux de variation de $f$ entre $1$ et $1 + h$ vaut $2 + h$ ; par conséquent $f'(1) = 2$.
  4. La tangente à la courbe de la fonction inverse au point d’abscisse $2$ a pour équation $y = -\dfrac{1}{4}x + 1$.
  5. Pour $x > 0$, on pose $g(x) = \sqrt{x}$. Alors $g'(4) = \dfrac{1}{2}$.
  6. La suite définie pour tout $n \in \N$ par $u_n = 3 - 2n$ est arithmétique de raison $3$.
  7. $1 + 2 + 2^2 + \cdots + 2^{10} = 2^{11} - 1$.
  8. Une variable aléatoire $X$ prend les valeurs $-1$, $0$ et $2$ avec les probabilités respectives $0,3$, $0,5$ et $0,2$. Son espérance vaut $\dfrac{1}{3}$.
  9. Si une variable aléatoire $X$ vérifie $E(X) = 2$ et $V(X) = 4$, alors $Y = 3X - 1$ vérifie $E(Y) = 5$ et $V(Y) = 12$.

indices:
  - |
    Trinôme : pense au discriminant et au signe de $a$. Tangente : $y = f'(a)(x - a) + f(a)$. Suite : calcule $u_{n+1} - u_n$. Variable aléatoire : reviens à la définition de l’espérance et aux formules pour $aX + b$.
  - |
    Affirmation 2 : essaie $m = 0$. Affirmation 5 : la dérivée de $\sqrt{x}$ est $\dfrac{1}{2\sqrt{x}}$. Affirmation 7 : c’est la somme des $11$ premiers termes d’une suite géométrique de raison $2$. Affirmation 8 : l’espérance n’est pas la moyenne des valeurs. Affirmation 9 : $V(aX + b) = a^2\,V(X)$.

correction: |
  > **1. Démarche.** Le signe d’un trinôme dépend du signe de $a$ et du nombre de racines : on calcule le discriminant.

  $\Delta = (-3)^2 - 4 \times 2 \times 5 = 9 - 40 = -31 < 0$. Le trinôme n’a pas de racine, donc il garde le signe de $a = 2 > 0$ sur $\R$. **Vrai.**

  > **2. Démarche.** « Pour tout $m$ » : pour montrer que c’est faux, il suffit de trouver **une** valeur de $m$ pour laquelle l’équation n’a pas deux solutions distinctes. On regarde quand le discriminant est négatif ou nul.

  $\Delta = m^2 - 4$. Pour $m = 0$, l’équation devient $x^2 + 1 = 0$, qui n’a aucune solution réelle ($\Delta = -4 < 0$, ou plus simplement $x^2 + 1 \geq 1$). **Faux.**

  Plus précisément, l’équation a deux solutions distinctes seulement si $m^2 - 4 > 0$, c’est-à-dire si $m < -2$ ou $m > 2$.

  > **3. Démarche.** On écrit le taux de variation, on développe, on simplifie par $h$ (qui est non nul), puis on fait tendre $h$ vers $0$.

  $$
  \frac{f(1 + h) - f(1)}{h} = \frac{1 + 2h + h^2 - 1}{h} = \frac{h(2 + h)}{h} = 2 + h.
  $$

  Quand $h$ tend vers $0$, $2 + h$ tend vers $2$ : $f$ est dérivable en $1$ et $f'(1) = 2$. **Vrai.**

  > **4. Démarche.** On applique la méthode du cours : calculer $f(2)$, puis $f'(2)$, puis remplacer dans $y = f'(a)(x - a) + f(a)$ avec $a = 2$.

  Avec $f(x) = \dfrac{1}{x}$ : $f(2) = \dfrac{1}{2}$ et $f'(x) = -\dfrac{1}{x^2}$, donc $f'(2) = -\dfrac{1}{4}$.

  $$
  y = -\frac{1}{4}(x - 2) + \frac{1}{2} = -\frac{1}{4}x + \frac{1}{2} + \frac{1}{2} = -\frac{1}{4}x + 1.
  $$

  **Vrai.**

  > **5. Démarche.** On dérive avec la formule du cours, puis on remplace $x$ par $4$.

  Pour $x > 0$, $g'(x) = \dfrac{1}{2\sqrt{x}}$, donc $g'(4) = \dfrac{1}{2 \times 2} = \dfrac{1}{4}$. **Faux.** L’erreur classique est d’oublier la racine au dénominateur.

  > **6. Démarche.** Une suite est arithmétique si la différence $u_{n+1} - u_n$ est constante ; cette constante est la raison.

  $u_{n+1} - u_n = 3 - 2(n + 1) - (3 - 2n) = -2$. La suite est bien arithmétique, mais de raison $-2$ : le nombre $3$ est son premier terme $u_0$. **Faux.**

  > **7. Démarche.** On reconnaît une somme de termes consécutifs d’une suite géométrique de raison $q = 2$. On compte les termes : de $2^0$ à $2^{10}$, il y en a $11$.

  $$
  1 + 2 + 2^2 + \cdots + 2^{10} = \frac{1 - 2^{11}}{1 - 2} = \frac{1 - 2^{11}}{-1} = 2^{11} - 1.
  $$

  **Vrai.** Cette somme vaut $2\,047$.

  > **8. Démarche.** L’espérance est une moyenne **pondérée par les probabilités**, et non la moyenne des valeurs.

  $E(X) = 0,3 \times (-1) + 0,5 \times 0 + 0,2 \times 2 = -0,3 + 0,4 = 0,1$. **Faux.**

  Le nombre $\dfrac{1}{3}$ est la moyenne simple $\dfrac{-1 + 0 + 2}{3}$, qui ne tient pas compte des probabilités.

  > **9. Démarche.** On applique les formules de la transformation affine : $E(aX + b) = a\,E(X) + b$ et $V(aX + b) = a^2\,V(X)$.

  $E(Y) = 3 \times 2 - 1 = 5$, mais $V(Y) = 3^2 \times 4 = 36$, et non $12$. **Faux.**

  **À retenir.** Dans un vrai-faux, chaque réponse se justifie par un calcul ou une propriété du cours. Pour prouver qu’une affirmation générale (« pour tout… ») est fausse, **un seul contre-exemple suffit**. Les pièges classiques : la raison d’une suite arithmétique (c’est $u_{n+1} - u_n$, pas $u_0$), le nombre de termes d’une somme, l’espérance qui est une moyenne **pondérée**, et le carré dans $V(aX + b) = a^2\,V(X)$.
---
