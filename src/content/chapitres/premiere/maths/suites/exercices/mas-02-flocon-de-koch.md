---
titre: Le flocon de Koch
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - suites
  - Géométrie plane (Collège)
ordre: 2
enonce: |
  On part d’un triangle équilatéral de côté $1$ : c’est la figure $\mathcal{F}_0$. Pour passer de la figure $\mathcal{F}_n$ à la figure $\mathcal{F}_{n+1}$, on transforme **chaque** côté de la façon suivante :

  - on le partage en trois segments de même longueur ;
  - sur le segment du milieu, on construit, vers l’extérieur, un triangle équilatéral ;
  - puis on efface le segment du milieu.

  Chaque côté est ainsi remplacé par $4$ côtés $3$ fois plus courts. La figure $\mathcal{F}_1$ est une étoile à six branches ; en répétant la construction, on obtient une figure de plus en plus découpée, appelée « flocon de Koch ».

  Pour tout $n \in \N$, on note $c_n$ le nombre de côtés de $\mathcal{F}_n$, $\ell_n$ la longueur d’un côté, $p_n$ le périmètre et $\mathcal{A}_n$ l’aire de $\mathcal{F}_n$. On rappelle que l’aire d’un triangle équilatéral de côté $a$ vaut $\dfrac{\sqrt{3}}{4}a^2$.

  **Partie A — Le périmètre.**

  1. Donner $c_0$, $\ell_0$, $p_0$, puis $c_1$, $\ell_1$ et $p_1$.
  2. Montrer que les suites $(c_n)$ et $(\ell_n)$ sont géométriques. Exprimer $c_n$, $\ell_n$ puis $p_n$ en fonction de $n$.
  3. Déterminer le sens de variation de $(p_n)$. Que devient $p_n$ quand $n$ devient grand ? À l’aide de la calculatrice, déterminer le plus petit entier $n$ tel que $p_n > 1000$.

  **Partie B — L’aire.**

  4. Calculer $\mathcal{A}_0$.
  5. Pour passer de $\mathcal{F}_n$ à $\mathcal{F}_{n+1}$, on ajoute un petit triangle équilatéral sur chacun des $c_n$ côtés. Montrer que

     $$
     \mathcal{A}_{n+1} = \mathcal{A}_n + \frac{\sqrt{3}}{12}\left(\frac{4}{9}\right)^n.
     $$

  6. En déduire que, pour tout $n \geq 1$,

     $$
     \mathcal{A}_n = \mathcal{A}_0 + \frac{\sqrt{3}}{12}\left(1 + \frac{4}{9} + \cdots + \left(\frac{4}{9}\right)^{n-1}\right),
     $$

     puis que, pour tout $n \in \N$, $\mathcal{A}_n = \dfrac{2\sqrt{3}}{5} - \dfrac{3\sqrt{3}}{20}\left(\dfrac{4}{9}\right)^n$.

  7. Vers quelle valeur l’aire $\mathcal{A}_n$ se rapproche-t-elle quand $n$ devient grand ? Exprimer cette valeur à l’aide de $\mathcal{A}_0$, puis comparer avec le résultat de la partie A.
indices:
  - |
    Piste générale : à chaque étape, le nombre de côtés est multiplié par $4$ et la longueur d’un côté est divisée par $3$. Le périmètre est le produit du nombre de côtés par la longueur d’un côté.
  - |
    Plus précis : chaque petit triangle ajouté à l’étape $n + 1$ a pour côté $\dfrac{\ell_n}{3}$. Pour la question 6, écris l’égalité de la question 5 pour $n = 0$, $1$, …, $n - 1$ et additionne : les aires intermédiaires se simplifient. Il reste une somme de termes d’une suite géométrique de raison $\dfrac{4}{9}$.
correction: |
  **Partie A.**

  > **1. Démarche.** On lit les valeurs sur le triangle de départ, puis on applique une fois la règle : chaque côté est remplacé par $4$ côtés $3$ fois plus courts.

  - $c_0 = 3$, $\ell_0 = 1$ et $p_0 = 3 \times 1 = 3$.
  - $c_1 = 3 \times 4 = 12$, $\ell_1 = \dfrac{1}{3}$ et $p_1 = 12 \times \dfrac{1}{3} = 4$.

  > **2. Démarche.** La règle de construction donne directement la relation entre deux termes consécutifs : on reconnaît la définition d’une suite géométrique, puis on applique la formule du terme général.

  Pour tout $n$, $c_{n+1} = 4c_n$ et $\ell_{n+1} = \dfrac{1}{3}\ell_n$ : $(c_n)$ est géométrique de raison $4$ et de premier terme $3$, et $(\ell_n)$ est géométrique de raison $\dfrac{1}{3}$ et de premier terme $1$. Donc

  $$
  c_n = 3 \times 4^n,
  $$

  $$
  \begin{aligned}
  \ell_n &= \left(\frac{1}{3}\right)^n \\
  &= \frac{1}{3^n},
  \end{aligned}
  $$

  $$
  \begin{aligned}
  p_n &= c_n \times \ell_n \\
  &= 3 \times \frac{4^n}{3^n} \\
  &= 3\left(\frac{4}{3}\right)^n.
  \end{aligned}
  $$

  > **3. Démarche.** $(p_n)$ est géométrique de raison $\dfrac{4}{3} > 1$ et de premier terme positif. Pour le seuil, on calcule les termes à la calculatrice (ou avec une boucle) jusqu’à dépasser $1000$.

  La suite $(p_n)$ est géométrique de raison $\dfrac{4}{3} > 1$ et de premier terme $3 > 0$ : elle est strictement croissante. Quand $n$ devient grand, $\left(\dfrac{4}{3}\right)^n$ devient aussi grand que l’on veut : le périmètre **dépasse n’importe quelle valeur**.

  À la calculatrice, $p_{20} \approx 946{,}0$ et $p_{21} \approx 1261{,}3$. Comme $(p_n)$ est croissante, le plus petit entier cherché est $n = 21$.

  **Partie B.**

  > **4. Démarche.** On applique la formule de l’aire d’un triangle équilatéral, avec $a = 1$.

  $$
  \mathcal{A}_0 = \frac{\sqrt{3}}{4} \times 1^2 = \frac{\sqrt{3}}{4}.
  $$

  > **5. Démarche.** L’aire ajoutée est celle de $c_n$ petits triangles équilatéraux identiques, de côté $\dfrac{\ell_n}{3}$. On calcule cette aire avec les expressions de la question 2, puis on simplifie les puissances.

  **Étape 1 : aire ajoutée.** Chaque petit triangle a pour côté $\dfrac{\ell_n}{3} = \dfrac{1}{3^{n+1}}$, donc pour aire $\dfrac{\sqrt{3}}{4} \times \dfrac{1}{9^{n+1}}$. Il y en a $c_n = 3 \times 4^n$, d’où l’aire ajoutée :

  $$
  \begin{aligned}
  3 \times 4^n \times \frac{\sqrt{3}}{4} \times \frac{1}{9^{n+1}} &= \frac{3\sqrt{3}}{4 \times 9} \times \frac{4^n}{9^n} \\
  &= \frac{\sqrt{3}}{12}\left(\frac{4}{9}\right)^n.
  \end{aligned}
  $$

  **Conclusion.** $\mathcal{A}_{n+1} = \mathcal{A}_n + \dfrac{\sqrt{3}}{12}\left(\dfrac{4}{9}\right)^n$.

  > **6. Démarche.** On écrit la relation de la question 5 pour $k = 0$, $1$, …, $n - 1$, et on additionne membre à membre : les aires intermédiaires $\mathcal{A}_1$, …, $\mathcal{A}_{n-1}$ apparaissent des deux côtés et se simplifient. Il reste une somme de termes d’une suite géométrique.

  **Étape 1 : additionner les relations.** On écrit la relation de la question 5 pour $k = 0$, $1$, …, $n - 1$ :

  $$
  \begin{aligned}
  \mathcal{A}_1 &= \mathcal{A}_0 + \frac{\sqrt{3}}{12} \\
  \mathcal{A}_2 &= \mathcal{A}_1 + \frac{\sqrt{3}}{12} \times \frac{4}{9} \\
  &\;\;\vdots \\
  \mathcal{A}_n &= \mathcal{A}_{n-1} + \frac{\sqrt{3}}{12}\left(\frac{4}{9}\right)^{n-1}
  \end{aligned}
  $$

  En additionnant membre à membre, $\mathcal{A}_1$, …, $\mathcal{A}_{n-1}$ se simplifient. On met $\dfrac{\sqrt{3}}{12}$ en facteur :

  $$
  \mathcal{A}_n = \mathcal{A}_0 + \frac{\sqrt{3}}{12}\left(1 + \frac{4}{9} + \cdots + \left(\frac{4}{9}\right)^{n-1}\right).
  $$

  **Étape 2 : somme géométrique.** La parenthèse est la somme de $n$ termes d’une suite géométrique de premier terme $1$ et de raison $\dfrac{4}{9}$. Comme $1 - \dfrac{4}{9} = \dfrac{5}{9}$ :

  $$
  \begin{aligned}
  1 + \frac{4}{9} + \cdots + \left(\frac{4}{9}\right)^{n-1} &= \frac{1 - \left(\frac{4}{9}\right)^n}{1 - \frac{4}{9}} \\
  &= \frac{9}{5}\left(1 - \left(\frac{4}{9}\right)^n\right).
  \end{aligned}
  $$

  **Étape 3 : expression de $\mathcal{A}_n$.** Avec $\mathcal{A}_0 = \dfrac{\sqrt{3}}{4}$ et $\dfrac{\sqrt{3}}{12} \times \dfrac{9}{5} = \dfrac{3\sqrt{3}}{20}$ :

  $$
  \begin{aligned}
  \mathcal{A}_n &= \frac{\sqrt{3}}{4} + \frac{3\sqrt{3}}{20}\left(1 - \left(\frac{4}{9}\right)^n\right) \\
  &= \frac{\sqrt{3}}{4} + \frac{3\sqrt{3}}{20} - \frac{3\sqrt{3}}{20}\left(\frac{4}{9}\right)^n.
  \end{aligned}
  $$

  Or

  $$
  \begin{aligned}
  \frac{\sqrt{3}}{4} + \frac{3\sqrt{3}}{20} &= \frac{5\sqrt{3} + 3\sqrt{3}}{20} \\
  &= \frac{8\sqrt{3}}{20} \\
  &= \frac{2\sqrt{3}}{5}.
  \end{aligned}
  $$

  **Étape 4 : le rang $0$.** Le raisonnement précédent suppose $n \geq 1$. Pour $n = 0$, la formule donne $\dfrac{8\sqrt{3}}{20} - \dfrac{3\sqrt{3}}{20} = \dfrac{\sqrt{3}}{4} = \mathcal{A}_0$ : elle reste vraie.

  **Conclusion.** Pour tout $n \in \N$, $\mathcal{A}_n = \dfrac{2\sqrt{3}}{5} - \dfrac{3\sqrt{3}}{20}\left(\dfrac{4}{9}\right)^n$.

  *Vérification pour $n = 1$ :* la formule donne $\dfrac{6\sqrt{3}}{15} - \dfrac{\sqrt{3}}{15} = \dfrac{\sqrt{3}}{3}$. Directement, $\mathcal{A}_0 + \dfrac{\sqrt{3}}{12} = \dfrac{3\sqrt{3} + \sqrt{3}}{12} = \dfrac{\sqrt{3}}{3}$.

  > **7. Démarche.** Comme $0 < \dfrac{4}{9} < 1$, les puissances $\left(\dfrac{4}{9}\right)^n$ se rapprochent de $0$ quand $n$ devient grand.

  $\mathcal{A}_n$ se rapproche de $\dfrac{2\sqrt{3}}{5}$. Or $\dfrac{2\sqrt{3}}{5} = \dfrac{8}{5} \times \dfrac{\sqrt{3}}{4} = \dfrac{8}{5}\mathcal{A}_0$ : l’aire du flocon ne dépasse jamais $1{,}6$ fois celle du triangle de départ.

  Comparaison : le périmètre devient aussi grand que l’on veut, alors que l’aire reste bornée. Le flocon de Koch est une figure d’aire finie entourée d’une frontière de longueur infinie.

  **À retenir.** Quand une figure se construit par étapes, on traduit la règle de construction en relation de récurrence : multiplication par un même nombre (suite géométrique) ou ajout d’une quantité (somme de termes). Pour passer de $\mathcal{A}_{n+1} = \mathcal{A}_n + (\text{terme})$ à une formule explicite, on additionne les égalités de proche en proche, puis on utilise la somme des termes d’une suite géométrique.
---
