---
titre: Une équation du troisième degré et le cosinus de 2π/9
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - nombres-complexes-exponentielle
  - nombres-complexes-algebrique
  - Continuité (spé maths)
ordre: 3
enonce: |
  On considère l’équation
  $$
  (E) : \quad x^3 - 3x + 1 = 0.
  $$
  On note $f(x) = x^3 - 3x + 1$ pour $x$ réel.

  **Partie A. Trois solutions réelles**

  1. Calculer $f(-2)$, $f(0)$, $f(1)$ et $f(2)$. En déduire que $(E)$ a au moins trois solutions réelles distinctes, toutes dans $\left]-2\,;\,2\right[$, puis qu’elle en a exactement trois.

  **Partie B. La méthode trigonométrique**

  2. À l’aide de la formule de Moivre, montrer que, pour tout réel $\theta$, $\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$.
  3. En déduire que, pour tout réel $\theta$, $f(2\cos\theta) = 2\cos(3\theta) + 1$.
  4. Déterminer les réels $\theta \in [0\,;\,\pi]$ tels que $\cos(3\theta) = -\dfrac{1}{2}$, et en déduire les trois solutions de $(E)$.

  **Partie C. Conséquences**

  5. On note $x_1$, $x_2$, $x_3$ les trois solutions. On admet que $f(x) = (x - x_1)(x - x_2)(x - x_3)$ pour tout réel $x$. En développant, montrer que $x_1 + x_2 + x_3 = 0$ et $x_1x_2x_3 = -1$.
  6. En déduire que
     $$
     \cos\frac{2\pi}{9} + \cos\frac{4\pi}{9} + \cos\frac{8\pi}{9} = 0 \qquad \text{et} \qquad \cos\frac{2\pi}{9}\cos\frac{4\pi}{9}\cos\frac{8\pi}{9} = -\frac{1}{8}.
     $$

  **Partie D. Le lien avec la méthode de Cardan**

  7. On cherche une solution de la forme $x = u + \dfrac{1}{u}$, avec $u$ complexe non nul. Montrer que $f\left(u + \dfrac{1}{u}\right) = u^3 + \dfrac{1}{u^3} + 1$.
  8. En déduire que $x = u + \dfrac{1}{u}$ est solution dès que $u^3$ est solution de $t^2 + t + 1 = 0$. Résoudre cette équation, et retrouver les solutions de la partie B en prenant $u$ de module $1$.
indices:
  - |
    Piste générale : $\cos(3\theta) = \operatorname{Re}\left((\cos\theta + \mathrm{i}\sin\theta)^3\right)$, et $\sin^2\theta = 1 - \cos^2\theta$. Pour la question 4, $\cos(3\theta) = \cos\left(\frac{2\pi}{3}\right)$ si et seulement si $3\theta = \pm\dfrac{2\pi}{3} + 2k\pi$.
  - |
    Plus précis : les solutions de $(E)$ sont $2\cos\left(\frac{2\pi}{9}\right)$, $2\cos\left(\frac{4\pi}{9}\right)$ et $2\cos\left(\frac{8\pi}{9}\right)$. Pour la partie D, $t^2 + t + 1 = 0$ a pour solutions $\mathrm{e}^{\pm\mathrm{i}\frac{2\pi}{3}}$ ; si $u = \mathrm{e}^{\mathrm{i}\theta}$, alors $u + \dfrac{1}{u} = 2\cos\theta$.
correction: |
  > **1. Démarche.** Changements de signe de la fonction continue $f$, puis théorème des valeurs intermédiaires sur trois intervalles disjoints ; un polynôme de degré $3$ a au plus $3$ racines.

  $f(-2) = -8 + 6 + 1 = -1$, $f(0) = 1$, $f(1) = 1 - 3 + 1 = -1$ et $f(2) = 8 - 6 + 1 = 3$.

  $f$ est continue (polynôme) et change de signe sur chacun des intervalles $]-2\,;\,0[$, $]0\,;\,1[$ et $]1\,;\,2[$. D’après le théorème des valeurs intermédiaires, $(E)$ a au moins une solution dans chacun, donc au moins trois solutions distinctes, toutes dans $]-2\,;\,2[$. Un polynôme de degré $3$ a au plus $3$ racines : $(E)$ a exactement trois solutions.

  > **2. Démarche.** On développe $(\cos\theta + \mathrm{i}\sin\theta)^3$ avec la formule du binôme et on identifie les parties réelles, puis on remplace $\sin^2\theta$.

  Par la formule de Moivre, $\cos(3\theta) + \mathrm{i}\sin(3\theta) = (\cos\theta + \mathrm{i}\sin\theta)^3$. La partie réelle du développement est $\cos^3\theta - 3\cos\theta\sin^2\theta$. Donc

  $$
  \cos(3\theta) = \cos^3\theta - 3\cos\theta\left(1 - \cos^2\theta\right) = 4\cos^3\theta - 3\cos\theta.
  $$

  > **3. Démarche.** On remplace $x$ par $2\cos\theta$ dans $f$ et on reconnaît la formule de la question 2.

  $$
  f(2\cos\theta) = 8\cos^3\theta - 6\cos\theta + 1 = 2\left(4\cos^3\theta - 3\cos\theta\right) + 1 = 2\cos(3\theta) + 1.
  $$

  > **4. Démarche.** On résout $\cos(3\theta) = \cos\dfrac{2\pi}{3}$, on garde les solutions de $[0\,;\,\pi]$, et on vérifie qu’elles donnent trois valeurs de $x = 2\cos\theta$ distinctes.

  $\cos(3\theta) = -\dfrac{1}{2} = \cos\dfrac{2\pi}{3}$ si et seulement si $3\theta = \dfrac{2\pi}{3} + 2k\pi$ ou $3\theta = -\dfrac{2\pi}{3} + 2k\pi$, soit $\theta = \dfrac{2\pi}{9} + \dfrac{2k\pi}{3}$ ou $\theta = -\dfrac{2\pi}{9} + \dfrac{2k\pi}{3}$ ($k$ entier). Dans $[0\,;\,\pi]$ :

  $$
  \theta = \frac{2\pi}{9}, \qquad \theta = \frac{8\pi}{9} \qquad \text{et} \qquad \theta = -\frac{2\pi}{9} + \frac{2\pi}{3} = \frac{4\pi}{9}.
  $$

  Pour ces trois valeurs, $f(2\cos\theta) = 2 \times \left(-\dfrac{1}{2}\right) + 1 = 0$. Le cosinus est strictement décroissant sur $[0\,;\,\pi]$, donc $2\cos\dfrac{2\pi}{9}$, $2\cos\dfrac{4\pi}{9}$ et $2\cos\dfrac{8\pi}{9}$ sont trois solutions distinctes : ce sont les trois solutions de $(E)$. Valeurs approchées : $1{,}532$ ; $0{,}347$ ; $-1{,}879$.

  > **5. Démarche.** On développe le produit et on identifie les coefficients de $x^2$ et le terme constant avec ceux de $x^3 - 3x + 1$.

  $$
  (x - x_1)(x - x_2)(x - x_3) = x^3 - (x_1 + x_2 + x_3)x^2 + (x_1x_2 + x_1x_3 + x_2x_3)x - x_1x_2x_3.
  $$

  Deux polynômes égaux pour tout réel $x$ ont les mêmes coefficients. Par identification avec $x^3 + 0x^2 - 3x + 1$ : $x_1 + x_2 + x_3 = 0$ et $-x_1x_2x_3 = 1$, soit $x_1x_2x_3 = -1$.

  > **6. Démarche.** On remplace $x_1$, $x_2$, $x_3$ par leurs valeurs trouvées à la question 4.

  $2\cos\dfrac{2\pi}{9} + 2\cos\dfrac{4\pi}{9} + 2\cos\dfrac{8\pi}{9} = 0$, d’où la première égalité en divisant par $2$. Et $8\cos\dfrac{2\pi}{9}\cos\dfrac{4\pi}{9}\cos\dfrac{8\pi}{9} = -1$, d’où la seconde.

  > **7. Démarche.** On développe $\left(u + \frac{1}{u}\right)^3$ avec la formule du binôme.

  $$
  \left(u + \frac{1}{u}\right)^3 = u^3 + 3u + \frac{3}{u} + \frac{1}{u^3}, \qquad \text{donc} \qquad f\left(u + \frac{1}{u}\right) = u^3 + \frac{1}{u^3} + 3\left(u + \frac{1}{u}\right) - 3\left(u + \frac{1}{u}\right) + 1 = u^3 + \frac{1}{u^3} + 1.
  $$

  > **8. Démarche.** On multiplie par $u^3 \neq 0$ pour faire apparaître $t^2 + t + 1$ avec $t = u^3$ ; on résout, on écrit les solutions sous forme exponentielle, puis on prend une racine cubique de module $1$.

  $u^3 + \dfrac{1}{u^3} + 1 = \dfrac{\left(u^3\right)^2 + u^3 + 1}{u^3}$ : si $t = u^3$ vérifie $t^2 + t + 1 = 0$, alors $f\left(u + \frac{1}{u}\right) = 0$.

  $t^2 + t + 1 = 0$ a pour discriminant $-3$ et pour solutions $t = -\dfrac{1}{2} \pm \dfrac{\sqrt{3}}{2}\mathrm{i} = \mathrm{e}^{\pm\mathrm{i}\frac{2\pi}{3}}$.

  On cherche $u = \mathrm{e}^{\mathrm{i}\theta}$ tel que $u^3 = \mathrm{e}^{\mathrm{i}3\theta} = \mathrm{e}^{\mathrm{i}\frac{2\pi}{3}}$, ce qui est vrai par exemple pour $\theta = \dfrac{2\pi}{9}$, $\dfrac{2\pi}{9} + \dfrac{2\pi}{3} = \dfrac{8\pi}{9}$ et $\dfrac{2\pi}{9} + \dfrac{4\pi}{3} = \dfrac{14\pi}{9}$. Alors $\dfrac{1}{u} = \overline{u}$ et $x = u + \overline{u} = 2\cos\theta$, ce qui donne

  $$
  2\cos\frac{2\pi}{9}, \qquad 2\cos\frac{8\pi}{9} \qquad \text{et} \qquad 2\cos\frac{14\pi}{9} = 2\cos\left(2\pi - \frac{4\pi}{9}\right) = 2\cos\frac{4\pi}{9}.
  $$

  On retrouve les trois solutions. Ici, la méthode de Cardan fait passer par des nombres complexes non réels, alors que les trois solutions sont réelles : c’est le même phénomène que dans l’équation de Bombelli.

  **À retenir.** La formule de Moivre donne $\cos(3\theta)$ en fonction de $\cos\theta$ ; le changement de variable $x = 2\cos\theta$ transforme certaines équations du troisième degré en une équation trigonométrique. Les relations entre coefficients et racines s’obtiennent en développant $(x - x_1)(x - x_2)(x - x_3)$.
---
