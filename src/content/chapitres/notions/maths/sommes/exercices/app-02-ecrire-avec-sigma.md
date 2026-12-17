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

  - **a.** Les termes sont les multiples de $3$ : $3k$, avec $3k = 3$ pour $k = 1$ et $3k = 99$ pour $k = 33$. La somme vaut $\displaystyle\sum_{k=1}^{33} 3k$.
  - **b.** Les termes sont les carrés : $k^2$, avec $k^2 = 400$ pour $k = 20$. La somme vaut $\displaystyle\sum_{k=1}^{20} k^2$.
  - **c.** Les termes sont $\dfrac{1}{2^k}$, de $k = 1$ à $k = 10$ car $2^{10} = 1\,024$. La somme vaut $\displaystyle\sum_{k=1}^{10} \frac{1}{2^k}$.
  - **d.** Les termes augmentent de $3$ et le premier vaut $4 = 3 \times 1 + 1$ : terme général $3k + 1$. Le dernier vérifie $3k + 1 = 61$, donc $k = 20$. La somme vaut $\displaystyle\sum_{k=1}^{20} (3k + 1)$.
  - **e.** Le terme de rang $k$ vaut $k$, avec le signe $+$ si $k$ est impair et $-$ si $k$ est pair. La somme vaut $\displaystyle\sum_{k=1}^{100} (-1)^{k+1} k$.

  > **2. Démarche.** Chaque paire « impair moins pair suivant » vaut $-1$ ; on compte les paires.

  $(1 - 2) + (3 - 4) + \cdots + (99 - 100)$ : il y a $50$ paires, chacune vaut $-1$, donc la somme vaut $-50$.

  **À retenir.** Une écriture avec $\Sigma$ demande un terme général et deux bornes. On la contrôle toujours en recalculant le premier et le dernier terme.
---
