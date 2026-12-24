---
titre: Trois équations fonctionnelles
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - primitives-equations-differentielles
  - derivation-convexite
  - sinus-cosinus
ordre: 2
enonce: |
  Dans une **équation fonctionnelle**, l’inconnue est une fonction, et la relation porte sur ses valeurs en plusieurs points. On cherche ici toutes les fonctions **dérivables sur $\R$** qui vérifient trois relations. L’idée commune : fixer une variable, dériver par rapport à l’autre, et se ramener à une équation différentielle du cours.

  On rappelle que si $f$ est dérivable sur $\R$ et si $c$ est un réel, la fonction $t \mapsto f(t + c)$ est dérivable, de dérivée $t \mapsto f'(t + c)$.

  **Partie A. $f(x + y) = f(x)\,f(y)$**

  On cherche les fonctions $f$ dérivables sur $\R$ telles que $f(x + y) = f(x)\,f(y)$ pour tous réels $x$ et $y$.

  1. Montrer que $f(0) = 0$ ou $f(0) = 1$, puis que, si $f(0) = 0$, $f$ est la fonction nulle.
  2. On suppose $f(0) = 1$ et on note $a = f'(0)$. En fixant $x$ et en dérivant par rapport à $y$, montrer que $f'(x) = a\,f(x)$ pour tout réel $x$. En déduire $f$.
  3. Conclure, sans oublier de vérifier que les fonctions trouvées conviennent.

  **Partie B. $f(x + y) = f(x) + f(y) + 2xy$**

  On cherche les fonctions $f$ dérivables sur $\R$ telles que $f(x + y) = f(x) + f(y) + 2xy$ pour tous réels $x$ et $y$.

  4. Calculer $f(0)$.
  5. On note $b = f'(0)$. Montrer que $f'(x) = 2x + b$ pour tout réel $x$, puis en déduire $f(x)$.
  6. Vérifier que les fonctions trouvées conviennent.

  **Partie C. $f'(x) = f(-x)$**

  On cherche les fonctions $f$ dérivables sur $\R$ telles que $f'(x) = f(-x)$ pour tout réel $x$. On note $A = f(0)$.

  7. Montrer que $f'$ est dérivable sur $\R$ et que $f''(x) = -f(x)$ pour tout réel $x$.
  8. On pose $\varphi(x) = f(x) - A\cos x - A\sin x$. Montrer que $\varphi(0) = 0$, $\varphi'(0) = 0$ et $\varphi''(x) = -\varphi(x)$ pour tout réel $x$.
  9. On pose $\psi(x) = \varphi(x)^2 + \varphi'(x)^2$. Montrer que $\psi$ est constante, puis que $\varphi$ est la fonction nulle.
  10. En déduire toutes les solutions, et vérifier qu’elles conviennent.
indices:
  - |
    Piste générale : commence toujours par donner à $x$ ou $y$ la valeur $0$. Pour dériver « par rapport à $y$ », considère $x$ comme une constante : $y \mapsto f(x + y)$ a pour dérivée $y \mapsto f'(x + y)$. Puis fais $y = 0$.
  - |
    Plus précis : en A, on obtient $f'(x) = f(x)\,f'(0)$, une équation $y' = ay$. En B, dérive par rapport à $x$ : $f'(x + y) = f'(x) + 2y$, puis prends $x = 0$. En C, la fonction $\psi$ se dérive en $2\varphi'(\varphi + \varphi'')$ ; une somme de deux carrés nulle impose que chaque carré soit nul.
correction: |
  > **1. Démarche.** On prend $x = y = 0$, puis seulement $y = 0$.

  **Étape 1 : valeurs possibles de $f(0)$.** On prend $x = y = 0$ dans l’égalité $f(x + y) = f(x)\,f(y)$ :

  $$
  \begin{aligned}
  & f(0) = f(0)^2 \\
  \iff\ & f(0)\big(f(0) - 1\big) = 0 \\
  \iff\ & f(0) = 0 \ \text{ou} \ f(0) = 1.
  \end{aligned}
  $$

  **Étape 2 : cas $f(0) = 0$.** On prend $y = 0$, avec $x$ quelconque :

  $$
  \begin{aligned}
  f(x) &= f(x + 0) \\
  &= f(x)\,f(0) \\
  &= 0.
  \end{aligned}
  $$

  **Conclusion.** $f(0)$ vaut $0$ ou $1$. Si $f(0) = 0$, $f$ est la fonction nulle.

  > **2. Démarche.** À $x$ fixé, les deux membres sont des fonctions de $y$ égales : leurs dérivées sont égales. On fait ensuite $y = 0$.

  Fixons $x$. Pour tout réel $y$, $f(x + y) = f(x)\,f(y)$, où $f(x)$ est une constante. En dérivant par rapport à $y$ :

  $$
  f'(x + y) = f(x)\,f'(y).
  $$

  Avec $y = 0$ : $f'(x) = f(x)\,f'(0) = a\,f(x)$. Ceci vaut pour tout réel $x$ : $f$ est solution de l’équation $y' = ay$. D’après le cours, il existe un réel $C$ tel que $f(x) = C\,\mathrm{e}^{ax}$ pour tout $x$. Comme $f(0) = 1$, $C = 1$ : $f(x) = \mathrm{e}^{ax}$.

  > **3. Démarche.** On a montré que toute solution est de l’une des deux formes ; il reste la réciproque.

  La fonction nulle convient : $0 = 0 \times 0$. Pour tout réel $a$, $x \mapsto \mathrm{e}^{ax}$ est dérivable et $\mathrm{e}^{a(x + y)} = \mathrm{e}^{ax}\,\mathrm{e}^{ay}$ : elle convient.

  Les solutions sont donc la fonction nulle et les fonctions $x \mapsto \mathrm{e}^{ax}$, avec $a \in \R$. Ce sont les seules fonctions dérivables qui transforment les sommes en produits.

  > **4. Démarche.** On prend $x = y = 0$.

  $f(0) = f(0) + f(0) + 0$, donc $f(0) = 0$.

  > **5. Démarche.** À $y$ fixé, on dérive par rapport à $x$, puis on fait $x = 0$. On primitive ensuite.

  Fixons $y$. En dérivant par rapport à $x$ les deux membres de $f(x + y) = f(x) + f(y) + 2xy$ (où $f(y)$ et $2y$ sont des constantes) :

  $$
  f'(x + y) = f'(x) + 2y.
  $$

  Avec $x = 0$ : $f'(y) = b + 2y$, et ceci pour tout réel $y$. Donc $f$ est une primitive de $t \mapsto 2t + b$ : il existe un réel $c$ tel que $f(x) = x^2 + bx + c$. Comme $f(0) = 0$, $c = 0$, et $f(x) = x^2 + bx$.

  > **6. Démarche.** On développe les deux membres.

  Pour $f(x) = x^2 + bx$, avec $b$ réel quelconque :

  $$
  \begin{aligned}
  f(x + y) &= x^2 + 2xy + y^2 + bx + by \\
  &= (x^2 + bx) + (y^2 + by) + 2xy \\
  &= f(x) + f(y) + 2xy.
  \end{aligned}
  $$

  Les solutions sont les fonctions $x \mapsto x^2 + bx$, avec $b \in \R$.

  > **7. Démarche.** La relation dit que $f'$ est la composée de $f$ et de $x \mapsto -x$ : elle est donc dérivable, et on la dérive.

  Pour tout réel $x$, $f'(x) = f(-x)$. La fonction $x \mapsto f(-x)$ est dérivable (composée de $f$, dérivable, et d’une fonction affine), de dérivée $x \mapsto -f'(-x)$. Donc $f'$ est dérivable et :

  $$
  \begin{aligned}
  f''(x) &= -f'(-x) \\
  &= -f\big(-(-x)\big) \\
  &= -f(x),
  \end{aligned}
  $$

  en appliquant la relation au réel $-x$.

  > **8. Démarche.** Calcul direct, en utilisant $f'(0) = f(0) = A$ et $f'' = -f$.

  **Étape 1 : $\varphi(0)$.** On a $\varphi(x) = f(x) - A\cos x - A\sin x$, avec $f(0) = A$ :

  $$
  \varphi(0) = A - A \times 1 - A \times 0 = 0.
  $$

  **Étape 2 : $\varphi'(0)$.** On dérive :

  $$
  \varphi'(x) = f'(x) + A\sin x - A\cos x.
  $$

  Comme $f'(0) = f(-0) = f(0) = A$ :

  $$
  \varphi'(0) = A + 0 - A = 0.
  $$

  **Étape 3 : $\varphi''$.** On dérive encore, et on utilise $f'' = -f$ :

  $$
  \begin{aligned}
  \varphi''(x) &= f''(x) + A\cos x + A\sin x \\
  &= -f(x) + A\cos x + A\sin x \\
  &= -\big(f(x) - A\cos x - A\sin x\big) \\
  &= -\varphi(x).
  \end{aligned}
  $$

  **Conclusion.** $\varphi(0) = 0$, $\varphi'(0) = 0$ et $\varphi'' = -\varphi$.

  > **9. Démarche.** On dérive $\psi$ et on utilise $\varphi'' = -\varphi$. Une fonction constante égale à $0$, somme de deux carrés, force chaque carré à être nul.

  $\psi$ est dérivable et :

  $$
  \begin{aligned}
  \psi'(x) &= 2\varphi(x)\,\varphi'(x) + 2\varphi'(x)\,\varphi''(x) \\
  &= 2\varphi'(x)\big(\varphi(x) + \varphi''(x)\big) \\
  &= 0.
  \end{aligned}
  $$

  $\psi$ est donc constante sur $\R$, égale à $\psi(0) = 0^2 + 0^2 = 0$. Pour tout réel $x$, $\varphi(x)^2 + \varphi'(x)^2 = 0$ : deux carrés positifs de somme nulle sont nuls, donc $\varphi(x) = 0$.

  > **10. Démarche.** On a montré qu’une solution est forcément de la forme $A(\cos x + \sin x)$ ; on vérifie la réciproque.

  D’après la question 9, $f(x) = A\cos x + A\sin x$ pour tout réel $x$. Réciproquement, si $f(x) = A(\cos x + \sin x)$ avec $A$ réel quelconque :

  $$
  f'(x) = A(\cos x - \sin x)
  $$

  et

  $$
  \begin{aligned}
  f(-x) &= A\big(\cos(-x) + \sin(-x)\big) \\
  &= A(\cos x - \sin x).
  \end{aligned}
  $$

  Les solutions sont les fonctions $x \mapsto A(\cos x + \sin x)$, avec $A \in \R$.

  **À retenir.** Dans une relation qui fait intervenir plusieurs variables, on peut fixer l’une d’elles et dériver par rapport à l’autre : on obtient une équation différentielle, que l’on résout avec le cours. Le raisonnement donne seulement la forme des solutions : il faut toujours vérifier la réciproque. Pour montrer qu’une fonction est nulle, on peut montrer qu’une somme de carrés, nulle au départ, a une dérivée nulle.
---
