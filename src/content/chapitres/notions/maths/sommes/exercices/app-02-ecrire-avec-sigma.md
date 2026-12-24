---
titre: Écrire une somme avec Σ
type: application
notion: Le symbole Σ
difficulte: Facile
ordre: 2

enonce: |
  1. Écrire chacune des sommes suivantes à l’aide du symbole $\Sigma$.
     - **a.** $3 + 6 + 9 + \cdots + 99$
     - **b.** $1 + 4 + 9 + 16 + \cdots + 400$
     - **c.** $\dfrac{1}{2} + \dfrac{1}{4} + \dfrac{1}{8} + \cdots + \dfrac{1}{1\,024}$
     - **d.** $4 + 7 + 10 + \cdots + 61$
     - **e.** $1 - 2 + 3 - 4 + \cdots + 99 - 100$
  2. Calculer la somme **e** en regroupant les termes deux par deux.

indices:
  - |
    Cherche une expression du terme en fonction de sa position $k$ : un multiple de $k$, un carré, une puissance de $2$, ou une expression $ak + b$.
  - |
    Pour **d**, les termes augmentent de $3$ : essaie $3k + 1$. Pour **e**, un facteur $(-1)^{k+1}$ donne le signe $+$ pour $k$ impair.

correction: |
  > **1. Démarche.** On trouve le terme général $a_k$, puis la valeur de $k$ pour le premier et le dernier terme. On vérifie à chaque fois sur ces deux termes.

  **1.a.** Les termes sont les multiples de $3$ : le terme général est $3k$. Le premier terme est $3$, pour $k = 1$. Le dernier est $99$, pour $k = 33$.

  $$
  3 + 6 + 9 + \cdots + 99 = \sum_{k=1}^{33} 3k.
  $$

  **1.b.** Les termes sont les carrés : le terme général est $k^2$. Le premier terme est $1 = 1^2$, et le dernier est $400 = 20^2$.

  $$
  1 + 4 + 9 + \cdots + 400 = \sum_{k=1}^{20} k^2.
  $$

  **1.c.** Les dénominateurs sont les puissances de $2$ : le terme général est $\dfrac{1}{2^k}$. Le premier dénominateur est $2 = 2^1$, et le dernier est $1\,024 = 2^{10}$.

  $$
  \frac{1}{2} + \frac{1}{4} + \cdots + \frac{1}{1\,024} = \sum_{k=1}^{10} \frac{1}{2^k}.
  $$

  **1.d.** Les termes augmentent de $3$ en $3$ : le terme général est de la forme $3k + b$. Pour $k = 1$, on veut $4$, donc $b = 1$. Le dernier terme vérifie $3k + 1 = 61$, donc $3k = 60$ et $k = 20$.

  $$
  4 + 7 + 10 + \cdots + 61 = \sum_{k=1}^{20} (3k + 1).
  $$

  **1.e.** Au signe près, le terme de rang $k$ est $k$. Le signe est $+$ si $k$ est impair et $-$ si $k$ est pair : c’est celui de $(-1)^{k+1}$.

  $$
  \begin{aligned}
  & 1 - 2 + 3 - 4 + \cdots + 99 - 100 \\
  =\ & \sum_{k=1}^{100} (-1)^{k+1} k.
  \end{aligned}
  $$

  > **2. Démarche.** Chaque paire « impair moins pair suivant » vaut $-1$ ; on compte les paires.

  **Étape 1 : regroupement.** On regroupe chaque nombre impair avec le nombre pair qui le suit :

  $$
  (1 - 2) + (3 - 4) + \cdots + (99 - 100).
  $$

  **Étape 2 : comptage.** Chaque parenthèse est égale à $-1$. Il y a $100$ termes, donc $50$ parenthèses.

  **Conclusion.** La somme est égale à $50 \times (-1) = -50$.

  **À retenir.** Une écriture avec $\Sigma$ demande un terme général et deux bornes. On la contrôle toujours en recalculant le premier et le dernier terme.
---
