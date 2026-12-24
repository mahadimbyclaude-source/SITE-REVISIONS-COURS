---
titre: Dériver avec cos et sin
type: application
notion: Dérivées trigonométriques
difficulte: Facile
ordre: 8

enonce: |
  Calculer la dérivée de chaque fonction sur $\R$.

  1. $f(x) = \cos(2x)$
  2. $g(x) = \sin(3x + 1)$
  3. $h(x) = x\sin x$
  4. $k(x) = 2\cos x - \sin x$

indices:
  - |
    Piste générale : $\left(\cos(ax + b)\right)' = -a\sin(ax + b)$ et $\left(\sin(ax + b)\right)' = a\cos(ax + b)$.
  - |
    Plus précis : pour $h$, utilise la dérivée d’un produit avec $u(x) = x$ et $v(x) = \sin x$.

correction: |
  > **1. Démarche.** La fonction est de la forme $\cos(ax + b)$ : sa dérivée est $-a\sin(ax + b)$. On n’oublie ni le signe « $-$ », ni le facteur $a$.

  $f$ est dérivable sur $\R$. Avec $a = 2$ et $b = 0$ :

  $$
  f'(x) = -2\sin(2x).
  $$

  > **2. Démarche.** La fonction est de la forme $\sin(ax + b)$ : sa dérivée est $a\cos(ax + b)$.

  $g$ est dérivable sur $\R$. Avec $a = 3$ et $b = 1$ :

  $$
  g'(x) = 3\cos(3x + 1).
  $$

  > **3. Démarche.** C’est un produit de deux fonctions de $x$ : $(uv)' = u'v + uv'$.

  **Étape 1 : on pose $u$ et $v$.** $u(x) = x$, donc $u'(x) = 1$ ; $v(x) = \sin x$, donc $v'(x) = \cos x$.

  **Étape 2 : on applique la formule.** $h$ est dérivable sur $\R$ et

  $$
  \begin{aligned}
  h'(x) &= 1 \times \sin x + x \times \cos x \\
  &= \sin x + x\cos x.
  \end{aligned}
  $$

  > **4. Démarche.** C’est une somme : on dérive terme à terme, avec $(\cos x)' = -\sin x$ et $(\sin x)' = \cos x$.

  $k$ est dérivable sur $\R$ et

  $$
  \begin{aligned}
  k'(x) &= 2 \times (-\sin x) - \cos x \\
  &= -2\sin x - \cos x.
  \end{aligned}
  $$

  **À retenir.** Le signe « $-$ » n’apparaît que dans la dérivée du cosinus. Dans $\cos(ax + b)$, l’intérieur de la parenthèse ne change pas quand on dérive.
---
