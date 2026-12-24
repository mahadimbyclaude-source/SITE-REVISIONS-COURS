---
titre: Trois nombres en progression
type: controle
difficulte: Difficile
duree_estimee: 30
chapitres_mobilises:
  - suites
  - second-degre
ordre: 5

enonce: |
  Trois nombres $x_1$, $x_2$, $x_3$ sont trois termes consécutifs d’une suite arithmétique de somme $21$. Si on leur ajoute respectivement $0$, $1$ et $6$, on obtient trois termes consécutifs d’une suite géométrique.

  On cherche ces trois nombres.

  1. Montrer que $x_2 = 7$ et que les nombres s’écrivent $7 - r$, $7$ et $7 + r$, où $r$ est la raison de la suite arithmétique.
  2. Rappeler pourquoi, si trois nombres non nuls $a$, $b$, $c$ sont des termes consécutifs d’une suite géométrique, alors $b^2 = ac$.
  3. En déduire que $r$ vérifie l’équation $r^2 + 6r - 27 = 0$.
  4. Résoudre cette équation et donner les deux triplets de nombres possibles. Vérifier chaque triplet.

indices:
  - |
    Trois termes consécutifs d’une suite arithmétique s’écrivent $x_2 - r$, $x_2$, $x_2 + r$.
  - |
    Après ajout, les trois nombres sont $7 - r$, $8$ et $13 + r$. Applique la relation $b^2 = ac$ avec $b = 8$.
  - |
    Pour la dernière question, ne te contente pas de résoudre : calcule les nombres obtenus après ajout et vérifie qu’ils forment bien une progression géométrique.

correction: |
  > **1. Démarche.** On écrit les trois nombres en partant de celui du **milieu** : les raisons se simplifient alors dans la somme.

  **Étape 1 : écriture.** Dans une suite arithmétique de raison $r$, on passe d’un terme au suivant en ajoutant $r$. Donc $x_1 = x_2 - r$ et $x_3 = x_2 + r$.

  **Étape 2 : somme.**

  $$
  \begin{aligned}
  & x_1 + x_2 + x_3 = 21 \\
  \iff\ & (x_2 - r) + x_2 + (x_2 + r) = 21 \\
  \iff\ & 3x_2 = 21 \\
  \iff\ & x_2 = 7.
  \end{aligned}
  $$

  **Conclusion.** $x_2 = 7$, et les trois nombres sont $7 - r$, $7$ et $7 + r$.

  > **2. Démarche.** On exprime $b$ et $c$ en fonction de $a$ et de la raison $q$, puis on compare $b^2$ et $ac$.

  Dans une suite géométrique de raison $q$, on passe d’un terme au suivant en multipliant par $q$ : $b = aq$ et $c = bq = aq^2$. Donc

  $$
  b^2 = (aq)^2 = a^2q^2,
  $$

  $$
  ac = a \times aq^2 = a^2q^2.
  $$

  **Conclusion.** Les deux expressions sont égales : $b^2 = ac$.

  > **3. Démarche.** On ajoute $0$, $1$ et $6$ aux trois nombres, puis on applique l’égalité de la question 2.

  **Étape 1 : nouveaux nombres.** $7 - r + 0 = 7 - r$ ; $7 + 1 = 8$ ; $7 + r + 6 = 13 + r$.

  **Étape 2 : égalité.** Avec $a = 7 - r$, $b = 8$ et $c = 13 + r$, l’égalité $b^2 = ac$ s’écrit

  $$
  \begin{aligned}
  & 8^2 = (7 - r)(13 + r) \\
  \iff\ & 64 = 91 + 7r - 13r - r^2 \\
  \iff\ & 64 = 91 - 6r - r^2 \\
  \iff\ & r^2 + 6r - 27 = 0.
  \end{aligned}
  $$

  > **4. Démarche.** On résout l’équation du second degré. On a raisonné en supposant que les nombres existent : il faut donc **vérifier** chaque triplet à la fin.

  **Étape 1 : résolution.** $\Delta = 6^2 - 4 \times 1 \times (-27) = 36 + 108 = 144 > 0$ et $\sqrt{\Delta} = 12$. Donc

  $$
  \begin{aligned}
  r_1 &= \frac{-6 - 12}{2} = -9 \\
  r_2 &= \frac{-6 + 12}{2} = 3
  \end{aligned}
  $$

  **Étape 2 : cas $r = 3$.** Les nombres sont $4$, $7$ et $10$ ; leur somme est bien $21$. Après ajout, on obtient $4$, $8$ et $16$ : on multiplie à chaque fois par $2$, donc ils sont en progression géométrique.

  **Étape 3 : cas $r = -9$.** Les nombres sont $16$, $7$ et $-2$ ; leur somme est bien $21$. Après ajout, on obtient $16$, $8$ et $4$ : on multiplie à chaque fois par $\dfrac{1}{2}$, donc ils sont en progression géométrique.

  **Conclusion.** Il y a deux solutions : $(4\,;\,7\,;\,10)$ et $(16\,;\,7\,;\,-2)$.

  **À retenir.** Pour trois termes consécutifs d’une suite arithmétique, on les note $m - r$, $m$ et $m + r$ : la somme vaut $3m$. Pour trois termes consécutifs d’une suite géométrique, le carré du terme du milieu est égal au produit des deux autres.
---
