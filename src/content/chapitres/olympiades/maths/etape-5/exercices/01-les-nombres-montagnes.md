---
titre: Les nombres montagnes
type: olympiade
theme: Dénombrement
difficulte: Difficile
duree_estimee: 45
ordre: 1
enonce: |
  Un entier strictement positif est **croissant** si chacun de ses chiffres est strictement plus grand que celui qui le précède, comme $2\,579$. Il est **décroissant** si chacun de ses chiffres est strictement plus petit que celui qui le précède, comme $9\,410$. Un nombre à un seul chiffre est à la fois croissant et décroissant.

  1. Combien y a-t-il de nombres croissants à deux chiffres ? Quel est le plus grand nombre croissant ?
  2. Montrer qu’il y a exactement $511$ nombres croissants.
  3. Combien y a-t-il de nombres décroissants ?
  4. Un nombre est une **montagne** s’il commence par monter, puis descend : ses chiffres augmentent strictement jusqu’à un sommet, puis diminuent strictement, avec au moins un chiffre de chaque côté du sommet. Par exemple, $253$ et $148\,620$ sont des montagnes. Combien y a-t-il de montagnes dont le sommet est $4$ ?
  5. Montrer que le nombre total de montagnes est $173\,238$.
indices:
  - |
    Piste générale : un nombre croissant est entièrement connu dès que l’on sait **quels** chiffres il contient, car il n’y a qu’une façon de les ranger. Pour chaque chiffre de $1$ à $9$, il n’y a donc que deux possibilités.
  - |
    Plus précis : pour une montagne de sommet $p$, choisis séparément les chiffres de gauche (parmi $1$, …, $p - 1$) et ceux de droite (parmi $0$, …, $p - 1$). Pour la question 5, développe $(2^{p - 1} - 1)(2^p - 1)$ et additionne des sommes géométriques.
correction: |
  > **1. Démarche.** On range les nombres croissants à deux chiffres selon leur premier chiffre.

  **Étape 1 : compter.** Après $1$, il y a $8$ chiffres possibles ; après $2$, il y en a $7$ ; … ; après $8$, il y en a $1$. On trouve $8 + 7 + \cdots + 1 = 36$.

  **Étape 2 : le plus grand.** Un nombre croissant ne contient pas $0$, car il faudrait que $0$ soit en première position. Ses chiffres sont donc différents et choisis entre $1$ et $9$. Le nombre qui a le plus de chiffres est $123\,456\,789$.

  **Conclusion.** Il y a $36$ nombres croissants à deux chiffres, et le plus grand nombre croissant est $123\,456\,789$.

  > **2. Démarche.** On associe à chaque nombre croissant l’ensemble de ses chiffres. On compte alors des ensembles.

  **Étape 1 : la correspondance.** Si l’on choisit des chiffres différents entre $1$ et $9$, il y a une seule façon de les ranger dans l’ordre croissant. Choisir un nombre croissant revient donc à choisir un ensemble **non vide** de chiffres.

  **Étape 2 : compter les ensembles.** Pour chacun des $9$ chiffres, on décide : « je le prends » ou « je ne le prends pas ». Cela fait $2^9 = 512$ choix.

  **Étape 3 : retirer le choix vide.** Il faut prendre au moins un chiffre : $512 - 1 = 511$.

  **Conclusion.** Il y a $511$ nombres croissants.

  > **3. Démarche.** On fait la même chose, mais le chiffre $0$ est maintenant autorisé, à la fin.

  **Étape 1 : compter.** Il y a $10$ chiffres disponibles, donc $2^{10} = 1\,024$ choix.

  **Étape 2 : retirer les choix interdits.** Le choix vide ne donne aucun nombre. Le choix du seul chiffre $0$ donne le nombre $0$, qui n’est pas strictement positif.

  **Conclusion.** Il y a $1\,024 - 2 = 1\,022$ nombres décroissants.

  > **4. Démarche.** On choisit séparément la montée et la descente, puis on multiplie.

  **Étape 1 : la montée.** À gauche du sommet $4$, on choisit un ensemble non vide de chiffres parmi $1$, $2$, $3$ : $2^3 - 1 = 7$ choix.

  **Étape 2 : la descente.** À droite, on choisit un ensemble non vide de chiffres parmi $0$, $1$, $2$, $3$ : $2^4 - 1 = 15$ choix.

  **Conclusion.** Il y a $7 \times 15 = 105$ montagnes de sommet $4$.

  > **5. Démarche.** On refait le calcul avec un sommet $p$, puis on additionne pour $p$ allant de $2$ à $9$.

  **Étape 1 : pour un sommet $p$.** Il y a $(2^{p - 1} - 1)(2^p - 1)$ montagnes. Le sommet doit être au moins $2$, pour qu’il y ait un chiffre à gauche.

  **Étape 2 : développer.**

  $$
  \begin{aligned}
  & (2^{p - 1} - 1)(2^p - 1) \\
  =\ & 2^{2p - 1} - 2^{p - 1} - 2^p + 1 \\
  =\ & 2^{2p - 1} - 3 \times 2^{p - 1} + 1
  \end{aligned}
  $$

  car $2^p = 2 \times 2^{p - 1}$.

  **Étape 3 : additionner chaque partie.** Pour $p$ allant de $2$ à $9$ :

  - $2^3 + 2^5 + \cdots + 2^{17}$ est une somme géométrique de raison $4$ avec $8$ termes. Elle vaut $8 \times \dfrac{4^8 - 1}{3} = 174\,760$ ;
  - $2 + 4 + \cdots + 256 = 510$, à multiplier par $3$ : cela fait $1\,530$ ;
  - le nombre $1$ est ajouté $8$ fois.

  $$
  174\,760 - 1\,530 + 8 = 173\,238
  $$

  **Conclusion.** Il y a $173\,238$ nombres montagnes.

  **À retenir.** Quand l’ordre est **imposé**, choisir un nombre revient à choisir un ensemble. Et le nombre de façons de choisir un ensemble parmi $n$ objets est $2^n$ : deux possibilités pour chaque objet.
---
