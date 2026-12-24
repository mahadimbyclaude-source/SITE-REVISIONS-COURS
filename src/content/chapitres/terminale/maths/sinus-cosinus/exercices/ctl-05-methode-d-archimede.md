---
titre: Approcher π avec des polygones
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - sinus-cosinus
  - suites
  - limites-fonctions
ordre: 5

enonce: |
  **Partie A. Trois inégalités.** Pour tout réel $x \geq 0$, on veut montrer que :

  $$
  x - \frac{x^3}{6} \leq \sin x \leq x \qquad\text{et}\qquad \cos x \geq 1 - \frac{x^2}{2}.
  $$

  1. Montrer que $\sin x \leq x$ pour tout $x \geq 0$.
  2. En étudiant $k(x) = \cos x - 1 + \dfrac{x^2}{2}$, montrer que $\cos x \geq 1 - \dfrac{x^2}{2}$ pour tout $x \geq 0$.
  3. En étudiant $h(x) = \sin x - x + \dfrac{x^3}{6}$, montrer que $\sin x \geq x - \dfrac{x^3}{6}$ pour tout $x \geq 0$.

  **Partie B. Polygones inscrits dans un cercle.** Pour tout entier $n \geq 3$, on inscrit dans un cercle de centre $O$ et de rayon $1$ un polygone régulier à $n$ côtés. On note $p_n$ son demi-périmètre.

  4. Soit $[AB]$ un côté du polygone. Justifier que l’angle $\widehat{AOB}$ mesure $\dfrac{2\pi}{n}$, puis que $AB = 2\sin\left(\dfrac{\pi}{n}\right)$. En déduire que $p_n = n\sin\left(\dfrac{\pi}{n}\right)$.
  5. Calculer $p_6$ et interpréter.
  6. Montrer que, pour tout $n \geq 3$ :

     $$
     \pi - \frac{\pi^3}{6n^2} \leq p_n \leq \pi.
     $$

  7. En déduire la limite de la suite $(p_n)$. Interpréter.
  8. Archimède a utilisé un polygone à $96$ côtés. On donne $p_{96} \approx 3,141\,03$. Majorer l’erreur commise en approchant $\pi$ par $p_{96}$.
  9. En utilisant $\pi < 3,2$, déterminer un entier $n$ pour lequel $p_n$ est une valeur approchée de $\pi$ à $10^{-4}$ près.

indices:
  - |
    Partie A : chaque inégalité sert à trouver le signe de la dérivée dans la suivante. $k'(x) = x - \sin x$ et $h'(x) = \cos x - 1 + \dfrac{x^2}{2} = k(x)$.
  - |
    Question 4 : les $n$ angles au centre ont la même mesure et font un tour complet. Le triangle $AOB$ est isocèle en $O$ : la hauteur issue de $O$ le coupe en deux triangles rectangles d’angle $\dfrac{\pi}{n}$ en $O$.
  - |
    Question 6 : applique la partie A avec $x = \dfrac{\pi}{n}$, puis multiplie par $n$. Question 9 : cherche $n$ tel que $\dfrac{\pi^3}{6n^2} < 10^{-4}$, en majorant $\pi^3$ grâce à $\pi < 3,2$.

correction: |
  **Partie A.**

  > **Démarche.** Les trois inégalités se démontrent « en cascade » : on étudie chaque fois une fonction différence, et le signe de sa dérivée découle de l’inégalité précédente.

  **1.** **Étape 1 : fonction différence.** On pose $g(x) = x - \sin x$ sur $\interfo{0}{+\infty}$. Alors $g'(x) = 1 - \cos x \geq 0$, car $\cos x \leq 1$ : $g$ est croissante.

  **Étape 2 : minimum.** Pour tout $x \geq 0$, $g(x) \geq g(0) = 0$.

  **Conclusion.** Pour tout $x \geq 0$, $\sin x \leq x$.

  **2.** **Étape 1 : dérivée.** $k'(x) = -\sin x + x = g(x)$. D’après la question 1, $k'(x) \geq 0$ : $k$ est croissante sur $\interfo{0}{+\infty}$.

  **Étape 2 : minimum.** Pour tout $x \geq 0$, $k(x) \geq k(0) = 1 - 1 + 0 = 0$.

  **Conclusion.** Pour tout $x \geq 0$, $\cos x \geq 1 - \dfrac{x^2}{2}$.

  **3.** **Étape 1 : dérivée.** La dérivée de $\dfrac{x^3}{6}$ est $\dfrac{3x^2}{6} = \dfrac{x^2}{2}$ :

  $$
  h'(x) = \cos x - 1 + \frac{x^2}{2} = k(x).
  $$

  D’après la question 2, $h'(x) \geq 0$ : $h$ est croissante sur $\interfo{0}{+\infty}$.

  **Étape 2 : minimum.** Pour tout $x \geq 0$, $h(x) \geq h(0) = 0$.

  **Conclusion.** Pour tout $x \geq 0$, $\sin x \geq x - \dfrac{x^3}{6}$.

  **Partie B.**

  > **4. Démarche.** On découpe le polygone en $n$ triangles isocèles identiques de sommet $O$. Dans l’un d’eux, la hauteur issue de $O$ crée un triangle rectangle, où l’on applique la définition du sinus.

  **Étape 1 : angle au centre.** Les $n$ côtés du polygone régulier ont la même longueur, donc les $n$ angles au centre sont égaux. Leur somme est $2\pi$ : chacun mesure $\dfrac{2\pi}{n}$.

  **Étape 2 : triangle rectangle.** $OA = OB = 1$ : le triangle $AOB$ est isocèle en $O$. On note $H$ le milieu de $[AB]$. La droite $(OH)$ est à la fois hauteur et bissectrice issue de $O$ : le triangle $AOH$ est rectangle en $H$, et $\widehat{AOH} = \dfrac{\pi}{n}$.

  **Étape 3 : longueur du côté.**

  $$
  \begin{aligned}
  AH &= OA \times \sin\left(\frac{\pi}{n}\right) = \sin\left(\frac{\pi}{n}\right) \\
  AB &= 2AH = 2\sin\left(\frac{\pi}{n}\right)
  \end{aligned}
  $$

  **Étape 4 : demi-périmètre.** Le périmètre est $n \times AB$, donc :

  $$
  p_n = \frac{n \times 2\sin\left(\frac{\pi}{n}\right)}{2} = n\sin\left(\frac{\pi}{n}\right).
  $$

  > **5. Démarche.** On applique la formule avec $n = 6$ et une valeur remarquable, puis on reconnaît la figure.

  **Étape 1 : calcul.** $p_6 = 6\sin\left(\dfrac{\pi}{6}\right) = 6 \times \dfrac{1}{2} = 3$.

  **Conclusion.** L’hexagone régulier inscrit a six côtés égaux au rayon $1$ : son périmètre est $6$ et son demi-périmètre est $3$. C’est une première approximation, grossière, de $\pi$.

  > **6. Démarche.** On applique l’encadrement de la partie A avec $x = \dfrac{\pi}{n} \geq 0$, puis on multiplie par $n > 0$ pour faire apparaître $p_n$.

  **Étape 1 : encadrement du sinus.** On applique la partie A avec $x = \dfrac{\pi}{n} \geq 0$, et $x^3 = \dfrac{\pi^3}{n^3}$ :

  $$
  \frac{\pi}{n} - \frac{\pi^3}{6n^3} \leq \sin\left(\frac{\pi}{n}\right) \leq \frac{\pi}{n}.
  $$

  **Étape 2 : multiplication par $n > 0$.**

  $$
  \pi - \frac{\pi^3}{6n^2} \leq n\sin\left(\frac{\pi}{n}\right) \leq \pi.
  $$

  **Conclusion.** Pour tout $n \geq 3$, $\pi - \dfrac{\pi^3}{6n^2} \leq p_n \leq \pi$.

  > **7. Démarche.** L’encadrement a deux bornes qui tendent vers $\pi$ : le théorème des gendarmes conclut.

  **Étape 1 : limites des bornes.** $\dfrac{\pi^3}{6n^2}$ tend vers $0$, donc $\pi - \dfrac{\pi^3}{6n^2}$ tend vers $\pi$. L’autre borne est constante, égale à $\pi$.

  **Étape 2 : théorème des gendarmes.** $\lim\limits_{n \to +\infty} p_n = \pi$.

  **Conclusion.** Le périmètre $2p_n$ du polygone tend vers $2\pi$, le périmètre du cercle : quand le nombre de côtés augmente, le polygone « épouse » le cercle.

  > **8. Démarche.** L’encadrement donne $0 \leq \pi - p_n \leq \dfrac{\pi^3}{6n^2}$ : il suffit d’évaluer ce majorant pour $n = 96$.

  **Étape 1 : majoration de l’erreur.** L’encadrement de la question 6 s’écrit $0 \leq \pi - p_n \leq \dfrac{\pi^3}{6n^2}$.

  **Étape 2 : cas $n = 96$.**

  $$
  \frac{\pi^3}{6 \times 96^2} = \frac{\pi^3}{55\,296} \approx 0{,}000\,56.
  $$

  **Conclusion.** L’erreur est inférieure à $6 \times 10^{-4}$. Comme $p_{96} \approx 3{,}141\,03$, Archimède pouvait affirmer que $\pi$ est compris entre $3{,}141$ et $3{,}142$.

  > **9. Démarche.** On ne peut pas utiliser la valeur de $\pi$ qu’on cherche à approcher : on majore $\pi^3$ avec $\pi < 3{,}2$, puis on résout une inéquation sur $n$.

  **Étape 1 : majorer $\pi^3$.** On ne peut pas utiliser la valeur de $\pi$, qu’on cherche justement à approcher. Comme $\pi < 3{,}2$ :

  $$
  \frac{\pi^3}{6n^2} < \frac{3{,}2^3}{6n^2} = \frac{32{,}768}{6n^2}.
  $$

  **Étape 2 : inéquation.** Il suffit que ce majorant ne dépasse pas $10^{-4}$ :

  $$
  \begin{aligned}
  & \frac{32{,}768}{6n^2} \leq 10^{-4} \\
  \iff\ & n^2 \geq \frac{32{,}768}{6 \times 10^{-4}} \\
  \iff\ & n \geq \sqrt{\frac{32{,}768}{6 \times 10^{-4}}}.
  \end{aligned}
  $$

  Cette racine carrée est environ égale à $233{,}7$.

  **Conclusion.** Pour $n = 234$, $0 \leq \pi - p_{234} < 10^{-4}$ : $p_{234}$ est une valeur approchée de $\pi$ à $10^{-4}$ près.

  **À retenir.** Des inégalités obtenues en cascade par l’étude de fonctions donnent des encadrements précis. Appliquées à une suite, elles fournissent à la fois sa limite (par les gendarmes) et une majoration explicite de l’erreur.
---
