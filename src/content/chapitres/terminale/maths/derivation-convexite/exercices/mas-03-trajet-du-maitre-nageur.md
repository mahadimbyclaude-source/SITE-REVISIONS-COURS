---
titre: Le trajet le plus rapide du maître-nageur
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - derivation-convexite
  - continuite
  - Dérivation (Première)
ordre: 3
enonce: |
  Un maître-nageur, sur la plage, aperçoit un nageur en difficulté. Le rivage est rectiligne. Dans un repère orthonormé d’unité le mètre, le rivage est l’axe des abscisses, le maître-nageur est au point $L(0\,;\,30)$ sur le sable et le nageur au point $N(60\,;\,-20)$ dans l’eau.

  Le maître-nageur court à $5$ m/s sur le sable et nage à $2$ m/s. Il court en ligne droite jusqu’à un point $E(x\,;\,0)$ du rivage, avec $x \in \interff{0}{60}$, puis nage en ligne droite jusqu’au nageur. On note $T(x)$ la durée du trajet, en secondes, et on pose :

  $$
  \begin{aligned}
  A(x) &= \sqrt{900 + x^2}, \\
  B(x) &= \sqrt{400 + (60 - x)^2}.
  \end{aligned}
  $$

  **Partie A. Le point d’entrée dans l’eau**

  1. Montrer que, pour tout $x \in \interff{0}{60}$ :

     $$
     T(x) = \frac{A(x)}{5} + \frac{B(x)}{2}.
     $$

  2. Montrer que $T'(x) = \dfrac{x}{5A(x)} - \dfrac{60 - x}{2B(x)}$, puis que :

     $$
     T''(x) = \frac{180}{A(x)^3} + \frac{200}{B(x)^3}.
     $$

     En déduire que $T$ est convexe et que $T'$ est strictement croissante sur $\interff{0}{60}$.
  3. Montrer que $T'$ s’annule en un unique réel $\alpha$ de $\interoo{0}{60}$, et que $T$ admet en $\alpha$ son minimum sur $\interff{0}{60}$. À l’aide de la calculatrice, encadrer $\alpha$ entre deux nombres décimaux d’amplitude $0{,}1$, puis donner la durée minimale au centième de seconde.
  4. Comparer cette durée minimale avec celle de trois autres stratégies, en donnant les valeurs exactes puis approchées :
     1. aller tout droit de $L$ à $N$ (on déterminera l’abscisse du point où le segment $[LN]$ coupe le rivage) ;
     2. courir jusqu’au point du rivage situé en face du nageur, puis nager perpendiculairement au rivage ;
     3. entrer dans l’eau tout de suite, au point $(0\,;\,0)$.

  **Partie B. La loi de la réfraction**

  On note $i_1$ l’angle entre la droite $(LE)$ et la perpendiculaire au rivage passant par $E$, et $i_2$ l’angle entre la droite $(EN)$ et cette même perpendiculaire.

  5. Pour $x \in \interoo{0}{60}$, montrer que $\sin i_1 = \dfrac{x}{A(x)}$ et $\sin i_2 = \dfrac{60 - x}{B(x)}$. En déduire que, pour le trajet le plus rapide :

     $$
     \frac{\sin i_1}{5} = \frac{\sin i_2}{2}.
     $$

  6. Plus généralement, on place le maître-nageur en $L(0\,;\,a)$ et le nageur en $N(d\,;\,-b)$, avec $a$, $b$, $d$ strictement positifs, et on note $v_1$ et $v_2$ les vitesses de course et de nage. On admet que les questions 2 et 3 se généralisent : le trajet le plus rapide passe par un unique point $E(\alpha\,;\,0)$, caractérisé par $\dfrac{\sin i_1}{v_1} = \dfrac{\sin i_2}{v_2}$. On pose $x_0 = \dfrac{ad}{a + b}$.
     1. Montrer que, si $v_1 = v_2$, alors $\alpha = x_0$, et interpréter.
     2. Montrer que, si $v_1 > v_2$, alors $\alpha > x_0$. Interpréter.
indices:
  - |
    Piste générale : la durée d’un trajet en ligne droite est la longueur divisée par la vitesse. Comme $T'' > 0$, $T'$ est strictement croissante : le corollaire du théorème des valeurs intermédiaires donne un unique point où $T'$ s’annule, et le signe de $T'$ de part et d’autre donne le minimum.
  - |
    Plus précis : pour dériver $\dfrac{x}{A(x)}$, utilise la formule du quotient, avec $A'(x) = \dfrac{x}{A(x)}$, puis réduis au même dénominateur en utilisant $A(x)^2 = 900 + x^2$. En 5, le triangle rectangle formé par $L$, $E$ et le point $(0\,;\,0)$ a des côtés de longueurs $x$, $30$ et $LE$. En 6.a, élève au carré l’égalité $\sin i_1 = \sin i_2$. En 6.b, calcule le signe de $T'(x_0)$.
correction: |
  > **1. Démarche.** Chaque morceau du trajet est un segment parcouru à vitesse constante : sa durée est sa longueur divisée par la vitesse. On calcule les longueurs avec la formule de la distance dans un repère orthonormé.

  **Étape 1 : longueur de la course.** Avec $L(0\,;\,30)$ et $E(x\,;\,0)$ :

  $$
  \begin{aligned}
  LE &= \sqrt{(x - 0)^2 + (0 - 30)^2} \\
  &= \sqrt{900 + x^2} \\
  &= A(x).
  \end{aligned}
  $$

  **Étape 2 : longueur de la nage.** Avec $N(60\,;\,-20)$ :

  $$
  \begin{aligned}
  EN &= \sqrt{(60 - x)^2 + (-20 - 0)^2} \\
  &= \sqrt{400 + (60 - x)^2} \\
  &= B(x).
  \end{aligned}
  $$

  **Conclusion.** Le maître-nageur parcourt $LE$ à $5$ m/s, puis $EN$ à $2$ m/s. La durée est la longueur divisée par la vitesse, donc $T(x) = \dfrac{A(x)}{5} + \dfrac{B(x)}{2}$.

  > **2. Démarche.** On dérive chaque racine avec la formule de $\sqrt{u}$, puis on dérive les quotients obtenus. Pour simplifier, on remplace $A(x)^2$ par $900 + x^2$ et $B(x)^2$ par $400 + (60 - x)^2$. Le signe de $T''$ donne la convexité de $T$ et les variations de $T'$.

  **Étape 1 : dérivée de $T$.** Avec $\left(\sqrt{u}\right)' = \dfrac{u'}{2\sqrt{u}}$, où $u'(x) = 2x$ pour $A$ et $u'(x) = -2(60 - x)$ pour $B$ :

  $$
  A'(x) = \frac{x}{A(x)}
  $$

  et

  $$
  B'(x) = -\frac{60 - x}{B(x)}.
  $$

  Donc

  $$
  \begin{aligned}
  T'(x) &= \frac{1}{5}A'(x) + \frac{1}{2}B'(x) \\
  &= \frac{x}{5A(x)} - \frac{60 - x}{2B(x)}.
  \end{aligned}
  $$

  **Étape 2 : dériver le premier quotient.** Dérivons $x \mapsto \dfrac{x}{A(x)}$ avec la formule du quotient :

  $$
  \begin{aligned}
  \left(\frac{x}{A(x)}\right)' &= \frac{A(x) - x\,A'(x)}{A(x)^2} \\
  &= \frac{A(x) - \dfrac{x^2}{A(x)}}{A(x)^2} \\
  &= \frac{A(x)^2 - x^2}{A(x)^3} \\
  &= \frac{900}{A(x)^3}.
  \end{aligned}
  $$

  **Étape 3 : dériver le second quotient.** De même, avec $\big(60 - x\big)' = -1$ :

  $$
  \begin{aligned}
  \left(\frac{60 - x}{B(x)}\right)' &= \frac{-B(x) - (60 - x)B'(x)}{B(x)^2} \\
  &= \frac{-B(x)^2 + (60 - x)^2}{B(x)^3} \\
  &= -\frac{400}{B(x)^3}.
  \end{aligned}
  $$

  **Étape 4 : dérivée seconde.**

  $$
  \begin{aligned}
  T''(x) &= \frac{1}{5} \times \frac{900}{A(x)^3} - \frac{1}{2} \times \left(-\frac{400}{B(x)^3}\right) \\
  &= \frac{180}{A(x)^3} + \frac{200}{B(x)^3}.
  \end{aligned}
  $$

  **Conclusion.** Les deux termes sont strictement positifs, donc $T''(x) > 0$ sur $\interff{0}{60}$ : $T$ est convexe, et $T'$ est strictement croissante.

  > **3. Démarche.** $T'$ est continue et strictement croissante : si elle change de signe entre $0$ et $60$, le corollaire du théorème des valeurs intermédiaires donne un unique zéro. Avant ce zéro $T' < 0$, après $T' > 0$ : c’est un minimum.

  **Étape 1 : signe de $T'$ aux bornes.**

  $$
  \begin{aligned}
  T'(0) &= -\frac{60}{2\sqrt{4\,000}} \\
  &= -\frac{3}{2\sqrt{10}} \approx -0{,}474 < 0,
  \end{aligned}
  $$

  $$
  \begin{aligned}
  T'(60) &= \frac{60}{5\sqrt{4\,500}} \\
  &= \frac{2}{5\sqrt{5}} \approx 0{,}179 > 0.
  \end{aligned}
  $$

  **Étape 2 : existence et unicité de $\alpha$.** $T'$ est dérivable, donc continue, et elle est strictement croissante sur $\interff{0}{60}$ d’après la question 2. D’après le corollaire du théorème des valeurs intermédiaires, elle s’annule en un unique réel $\alpha$ de $\interoo{0}{60}$.

  **Étape 3 : variations de $T$.** Comme $T'$ est strictement croissante, $T'(x) < 0$ pour $x < \alpha$ et $T'(x) > 0$ pour $x > \alpha$. Donc $T$ est décroissante sur $\interff{0}{\alpha}$, puis croissante sur $\interff{\alpha}{60}$ : son minimum est $T(\alpha)$.

  **Étape 4 : valeur approchée.** À la calculatrice, $T'(52{,}5) \approx -0{,}0019 < 0$ et $T'(52{,}6) \approx 0{,}0002 > 0$. Donc $52{,}5 < \alpha < 52{,}6$.

  **Conclusion.** Le trajet le plus rapide correspond à $x = \alpha$, avec $52{,}5 < \alpha < 52{,}6$. Sa durée est $T(\alpha) \approx 22{,}77$ s.

  > **4. Démarche.** Chaque stratégie correspond à une valeur de $x$ : on la trouve, puis on calcule $T(x)$.

  **4.a. Ligne droite.**

  **Étape 1 : valeur de $x$.** Le segment $[LN]$ coupe le rivage au point $(x\,;\,0)$. D’après le théorème de Thalès dans les deux triangles rectangles situés de part et d’autre du rivage :

  $$
  \begin{aligned}
  & \frac{x}{30} = \frac{60 - x}{20} \\
  \iff\ & 20x = 30(60 - x) \\
  \iff\ & 50x = 1\,800 \\
  \iff\ & x = 36.
  \end{aligned}
  $$

  **Étape 2 : durée.** On a $A(36) = \sqrt{900 + 36^2} = \sqrt{2\,196} = 6\sqrt{61}$ et $B(36) = \sqrt{400 + 24^2} = \sqrt{976} = 4\sqrt{61}$, donc

  $$
  \begin{aligned}
  T(36) &= \frac{6\sqrt{61}}{5} + \frac{4\sqrt{61}}{2} \\
  &= \frac{16\sqrt{61}}{5} \approx 24{,}99 \text{ s}.
  \end{aligned}
  $$

  **4.b. En face du nageur.** C’est $x = 60$ :

  $$
  \begin{aligned}
  T(60) &= \frac{\sqrt{4\,500}}{5} + \frac{20}{2} \\
  &= 6\sqrt{5} + 10 \approx 23{,}42 \text{ s}.
  \end{aligned}
  $$

  **4.c. À l’eau tout de suite.** C’est $x = 0$ :

  $$
  \begin{aligned}
  T(0) &= \frac{30}{5} + \frac{\sqrt{4\,000}}{2} \\
  &= 6 + 10\sqrt{10} \approx 37{,}62 \text{ s}.
  \end{aligned}
  $$

  **Conclusion.** Le trajet optimal fait gagner environ $2{,}2$ s sur la ligne droite, et environ $0{,}64$ s sur la stratégie « en face ». La ligne droite est le chemin le plus **court**, mais pas le plus **rapide** : il vaut mieux allonger la course, plus rapide, pour raccourcir la nage.

  **4.a. Ligne droite.** Le segment $[LN]$ coupe le rivage au point $(x\,;\,0)$ tel que les triangles rectangles de part et d’autre soient semblables (théorème de Thalès) : $\dfrac{x}{30} = \dfrac{60 - x}{20}$, soit $20x = 1\,800 - 30x$ et $x = 36$. Comme $\sqrt{900 + 36^2} = \sqrt{2\,196} = 6\sqrt{61}$ et $\sqrt{400 + 24^2} = \sqrt{976} = 4\sqrt{61}$ :

  $$
  \begin{aligned}
  T(36) &= \frac{6\sqrt{61}}{5} + \frac{4\sqrt{61}}{2} \\
  &= \frac{16\sqrt{61}}{5} \approx 24{,}99 \text{ s}.
  \end{aligned}
  $$

  **4.b. En face du nageur.** C’est $x = 60$ : $T(60) = \dfrac{\sqrt{4\,500}}{5} + \dfrac{20}{2} = 6\sqrt{5} + 10 \approx 23{,}42$ s.

  **4.c. À l’eau tout de suite.** C’est $x = 0$ : $T(0) = \dfrac{30}{5} + \dfrac{\sqrt{4\,000}}{2} = 6 + 10\sqrt{10} \approx 37{,}62$ s.

  Le trajet optimal fait gagner environ $2{,}2$ s sur la ligne droite, et environ $0{,}64$ s sur la stratégie « en face ». La ligne droite est le chemin le plus **court**, mais pas le plus **rapide** : il vaut mieux allonger la course, plus rapide, pour raccourcir la nage.

  > **5. Démarche.** On lit les sinus dans des triangles rectangles : la perpendiculaire au rivage en $E$ est verticale, donc le côté opposé à $i_1$ est horizontal. Puis on reconnaît ces sinus dans l’expression de $T'(x)$.

  **Étape 1 : $\sin i_1$.** Soit $H(0\,;\,0)$. Le triangle $LHE$ est rectangle en $H$, avec $HE = x$, $LH = 30$ et $LE = A(x)$. La droite $(LH)$ est parallèle à la perpendiculaire au rivage en $E$, donc l’angle $i_1$ est égal à l’angle en $L$ de ce triangle. Le côté opposé est $[HE]$ :

  $$
  \sin i_1 = \frac{HE}{LE} = \frac{x}{A(x)}.
  $$

  **Étape 2 : $\sin i_2$.** Soit $K(60\,;\,0)$. Le triangle $EKN$ est rectangle en $K$, avec $EK = 60 - x$, $KN = 20$ et $EN = B(x)$. De même :

  $$
  \sin i_2 = \frac{EK}{EN} = \frac{60 - x}{B(x)}.
  $$

  **Étape 3 : lien avec $T'$.** On reconnaît ces deux quotients dans l’expression de $T'(x)$ :

  $$
  T'(x) = \frac{\sin i_1}{5} - \frac{\sin i_2}{2}.
  $$

  **Conclusion.** Pour le trajet le plus rapide, $T'(\alpha) = 0$, donc $\dfrac{\sin i_1}{5} = \dfrac{\sin i_2}{2}$.

  *Vérification :* pour ce trajet, $\sin i_1 \approx 0{,}869$ et $\sin i_2 \approx 0{,}347$. Leur quotient vaut environ $2{,}5 = \dfrac{5}{2}$.

  *Remarque :* c’est la loi de Snell-Descartes. La lumière, qui va moins vite dans l’eau que dans l’air, suit elle aussi le chemin le plus rapide.

  > **6.a. Démarche.** Avec des vitesses égales, la condition devient $\sin i_1 = \sin i_2$. On l’élève au carré pour se débarrasser des racines, et on montre que $x_0$ la vérifie.

  **Étape 1 : les deux sinus.** Pour $x \in \interff{0}{d}$ :

  $$
  \sin i_1 = \frac{x}{\sqrt{a^2 + x^2}}
  $$

  et

  $$
  \sin i_2 = \frac{d - x}{\sqrt{b^2 + (d - x)^2}}.
  $$

  Ces deux nombres sont positifs : ils sont égaux si et seulement si leurs carrés le sont.

  **Étape 2 : égalité des carrés.** On fait le produit en croix, puis on simplifie $x^2(d - x)^2$ des deux côtés :

  $$
  \begin{aligned}
  & x^2\big(b^2 + (d - x)^2\big) = (d - x)^2\left(a^2 + x^2\right) \\
  \iff\ & x^2 b^2 = (d - x)^2 a^2 \\
  \iff\ & xb = (d - x)a \\
  \iff\ & x(a + b) = ad \\
  \iff\ & x = \frac{ad}{a + b} = x_0.
  \end{aligned}
  $$

  À la troisième ligne, on a utilisé que $xb$ et $(d - x)a$ sont positifs.

  **Étape 3 : cas $v_1 = v_2$.** La condition $\dfrac{\sin i_1}{v_1} = \dfrac{\sin i_2}{v_2}$ s’écrit $\sin i_1 = \sin i_2$. D’après l’étape 2, elle n’est vraie qu’en $x_0$, donc $\alpha = x_0$.

  **Conclusion.** $x_0$ est exactement l’abscisse du point où la droite $(LN)$ coupe le rivage (même calcul avec le théorème de Thalès qu’en 4.a). À vitesses égales, le chemin le plus rapide est le plus court.

  > **6.b. Démarche.** On calcule le signe de $T'(x_0)$ : comme $T'$ est strictement croissante et s’annule en $\alpha$, ce signe dit de quel côté de $\alpha$ se trouve $x_0$.

  **Étape 1 : signe de $T'(x_0)$.** D’après 6.a, en $x_0$ on a $\sin i_1 = \sin i_2$ ; notons $s$ cette valeur, strictement positive car $0 < x_0 < d$. Comme en 5, $T'(x) = \dfrac{\sin i_1}{v_1} - \dfrac{\sin i_2}{v_2}$, donc :

  $$
  \begin{aligned}
  T'(x_0) &= \frac{s}{v_1} - \frac{s}{v_2} \\
  &= s\,\frac{v_2 - v_1}{v_1 v_2} < 0
  \end{aligned}
  $$

  $$
  \text{car } v_1 > v_2.
  $$

  **Étape 2 : comparer $\alpha$ et $x_0$.** $T'$ est strictement croissante et $T'(\alpha) = 0 > T'(x_0)$, donc $\alpha > x_0$. Quand on court plus vite qu’on ne nage, on a intérêt à courir **plus loin** que le point de la ligne droite, pour nager moins longtemps. Dans l’exemple de la partie A, $x_0 = 36$ et $\alpha \approx 52{,}6$.

  **À retenir.** Pour optimiser une durée ou une distance faite de plusieurs morceaux, on écrit la fonction à minimiser, puis on montre qu’elle est **convexe** : sa dérivée est alors strictement croissante, et elle ne peut s’annuler qu’une fois, en un minimum. La condition $T'(\alpha) = 0$ se lit souvent géométriquement : ici, c’est la loi de la réfraction.
---
