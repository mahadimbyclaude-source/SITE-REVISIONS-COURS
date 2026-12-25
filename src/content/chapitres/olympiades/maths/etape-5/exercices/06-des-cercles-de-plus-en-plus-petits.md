---
titre: Des cercles de plus en plus petits
type: olympiade
theme: Géométrie
difficulte: Très difficile
duree_estimee: 50
ordre: 6
enonce: |
  Tous les cercles de l’exercice sont posés sur une même droite $(d)$ : ils sont tangents à $(d)$ et situés du même côté.

  1. Un cercle de rayon $R$ touche $(d)$ en $A$, et un cercle de rayon $r$ touche $(d)$ en $B$, avec $r \leq R$. Les deux cercles sont tangents l’un à l’autre. Montrer que $AB = 2\sqrt{Rr}$.
  2. On place, dans l’espace situé entre ces deux cercles et la droite, un troisième cercle de rayon $t$, tangent aux deux premiers et à $(d)$. Montrer que $\dfrac{1}{\sqrt{t}} = \dfrac{1}{\sqrt{R}} + \dfrac{1}{\sqrt{r}}$.
  3. On part de deux cercles tangents $C_0$ et $C_1$, de rayon $1$. On place $C_2$ entre $C_0$, $C_1$ et $(d)$, puis $C_3$ entre $C_0$, $C_2$ et $(d)$, puis $C_4$ entre $C_0$, $C_3$ et $(d)$, et ainsi de suite. Soit $r_n$ le rayon de $C_n$. Trouver une formule pour $r_n$, avec $n \geq 1$.
  4. À partir de quel cercle le rayon est-il inférieur à un millième ?
  5. Le cercle $C_0$ touche $(d)$ au point $O$. À quelle distance de $O$ le cercle $C_n$ touche-t-il $(d)$ ?
indices:
  - |
    Piste générale : relie les deux centres. Quand deux cercles sont tangents extérieurement, la distance entre les centres est la somme des rayons. Trace ensuite un triangle rectangle avec un côté parallèle à $(d)$.
  - |
    Plus précis : les côtés du triangle rectangle mesurent $AB$, $R - r$ et $R + r$. Pour la question 2, le point de contact du petit cercle est entre $A$ et $B$ : additionne deux distances. Pour la question 3, étudie la suite $x_n = \dfrac{1}{\sqrt{r_n}}$.
correction: |
  > **1. Démarche.** On construit un triangle rectangle à partir des deux centres, puis on applique le théorème de Pythagore.

  **Étape 1 : la figure.** Soit $\Omega$ et $\Omega'$ les centres des cercles de rayons $R$ et $r$. Les rayons $[\Omega A]$ et $[\Omega' B]$ sont perpendiculaires à $(d)$. Soit $H$ le point de $[\Omega A]$ tel que $HA = r$. Le quadrilatère $AB\Omega' H$ est un rectangle, donc $H\Omega' = AB$ et $\Omega H = R - r$.

  **Étape 2 : Pythagore.** Le triangle $\Omega H \Omega'$ est rectangle en $H$, et $\Omega \Omega' = R + r$ car les cercles sont tangents :

  $$
  \begin{aligned}
  AB^2 &= (R + r)^2 - (R - r)^2 \\
  &= 4Rr
  \end{aligned}
  $$

  **Conclusion.** $AB = \sqrt{4Rr} = 2\sqrt{Rr}$. Si $r = R$, le triangle est aplati, mais on a directement $AB = 2R$ : la formule reste vraie.

  > **2. Démarche.** Le petit cercle touche $(d)$ en un point $M$ situé entre $A$ et $B$. On applique trois fois la question 1.

  **Étape 1 : les trois distances.** $AM = 2\sqrt{Rt}$, $MB = 2\sqrt{rt}$ et $AB = 2\sqrt{Rr}$.

  **Étape 2 : l’égalité.** Comme $M$ est entre $A$ et $B$, on a $AM + MB = AB$, donc

  $$
  \sqrt{Rt} + \sqrt{rt} = \sqrt{Rr}.
  $$

  **Étape 3 : diviser.** On divise par $\sqrt{R} \times \sqrt{r} \times \sqrt{t}$, qui n’est pas nul :

  $$
  \frac{1}{\sqrt{r}} + \frac{1}{\sqrt{R}} = \frac{1}{\sqrt{t}}
  $$

  **Conclusion.** On a bien $\dfrac{1}{\sqrt{t}} = \dfrac{1}{\sqrt{R}} + \dfrac{1}{\sqrt{r}}$.

  > **3. Démarche.** On pose $x_n = \dfrac{1}{\sqrt{r_n}}$. La question 2 devient alors une relation très simple.

  **Étape 1 : la relation.** Le cercle $C_{n + 1}$ est placé entre $C_0$, de rayon $1$, et $C_n$, de rayon $r_n$. D’après la question 2 :

  $$
  x_{n + 1} = 1 + x_n
  $$

  **Étape 2 : la suite $(x_n)$.** Elle est arithmétique de raison $1$, et $x_1 = \dfrac{1}{\sqrt{1}} = 1$. Donc $x_n = n$ pour tout $n \geq 1$.

  **Étape 3 : revenir au rayon.** $\dfrac{1}{\sqrt{r_n}} = n$ donne $\sqrt{r_n} = \dfrac{1}{n}$.

  **Conclusion.** Pour tout $n \geq 1$, $r_n = \dfrac{1}{n^2}$. Les rayons sont $1$, $\dfrac{1}{4}$, $\dfrac{1}{9}$, $\dfrac{1}{16}$, …

  > **4. Démarche.** On résout $\dfrac{1}{n^2} < \dfrac{1}{1\,000}$, avec $n$ entier.

  Cela revient à $n^2 > 1\,000$. Or $31^2 = 961$ et $32^2 = 1\,024$.

  **Conclusion.** Le rayon est inférieur à un millième à partir du cercle $C_{32}$.

  > **5. Démarche.** Chaque cercle $C_n$ est tangent à $C_0$ : on applique la question 1 avec les rayons $1$ et $r_n$.

  $$
  \begin{aligned}
  2\sqrt{1 \times r_n} &= 2\sqrt{\frac{1}{n^2}} \\
  &= \frac{2}{n}
  \end{aligned}
  $$

  **Conclusion.** Le cercle $C_n$ touche $(d)$ à la distance $\dfrac{2}{n}$ du point $O$. Les cercles s’approchent de $O$ sans jamais l’atteindre.

  **À retenir.** Avec des cercles tangents, on relie toujours les **centres**. Et si une relation semble compliquée, on cherche une quantité mieux choisie (ici $\dfrac{1}{\sqrt{r}}$) pour laquelle elle devient une simple addition.
---
