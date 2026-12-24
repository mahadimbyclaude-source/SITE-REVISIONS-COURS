---
titre: Le guichet du cinéma et les nombres de Catalan
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - denombrement
  - Probabilités (Première)
ordre: 1
enonce: |
  Dans un quadrillage, on appelle **chemin** une suite de pas d’une unité, chacun vers la droite ($D$) ou vers le haut ($H$). Un chemin de $O(0\,;0)$ à $(n\,;n)$, avec $n \geq 1$, est **bon** s’il ne passe jamais strictement au-dessus de la diagonale d’équation $y = x$, c’est-à-dire si, à chaque instant, il a fait au moins autant de pas $D$ que de pas $H$. On note $C_n$ le nombre de bons chemins.

  **Partie A. Compter les bons chemins**

  1. Montrer qu’il y a $\dbinom{2n}{n}$ chemins de $O$ à $(n\,;n)$.
  2. Dessiner les bons chemins pour $n = 1$, $n = 2$ et $n = 3$. En déduire $C_1$, $C_2$ et $C_3$.
  3. **Le principe de réflexion.** Un chemin de $O$ à $(n\,;n)$ qui n’est pas bon touche la droite $\Delta$ d’équation $y = x + 1$. On considère le premier point où il la touche, et on remplace tous les pas qui suivent ce point : chaque $D$ devient $H$, et chaque $H$ devient $D$.
     1. Expliquer pourquoi cette opération revient à prendre le symétrique, par rapport à $\Delta$, de la partie du chemin située après ce point. Montrer que le nouveau chemin arrive en $(n - 1\,;n + 1)$.
     2. Inversement, montrer que tout chemin de $O$ à $(n - 1\,;n + 1)$ touche $\Delta$, et qu’en lui appliquant la même opération, on obtient un chemin de $O$ à $(n\,;n)$ qui n’est pas bon.
     3. En déduire le nombre de chemins de $O$ à $(n\,;n)$ qui ne sont pas bons, puis que
        $$
        C_n = \binom{2n}{n} - \binom{2n}{n + 1} = \frac{1}{n + 1}\binom{2n}{n}.
        $$
  4. Calculer $C_4$, $C_5$ et $C_6$.

  **Partie B. Le guichet du cinéma**

  Une place de cinéma coûte $10$ euros. Dans la file d’attente, $n$ spectateurs paient avec un billet de $10$ euros et $n$ autres avec un billet de $20$ euros. La caisse est vide à l’ouverture. On suppose que toutes les façons d’ordonner les deux types de spectateurs dans la file sont équiprobables.

  5. Montrer que la caissière peut rendre la monnaie à chaque spectateur si et seulement si le chemin associé à la file ($D$ pour un billet de $10$, $H$ pour un billet de $20$) est bon.
  6. En déduire la probabilité que la caissière n’ait jamais de problème de monnaie. Calculer cette probabilité pour $n = 5$.

  **Partie C. Une relation de récurrence**

  On pose $C_0 = 1$.

  7. Soit $n \geq 0$. Un bon chemin de $O$ à $(n + 1\,;n + 1)$ revient sur la diagonale une première fois après son départ, en un point $(k + 1\,;k + 1)$ avec $0 \leq k \leq n$. Montrer que le nombre de bons chemins dont le premier retour a lieu en $(k + 1\,;k + 1)$ est $C_k\,C_{n-k}$. En déduire que
     $$
     C_{n+1} = C_0\,C_n + C_1\,C_{n-1} + \cdots + C_n\,C_0 = \sum_{k=0}^{n} C_k\,C_{n-k}.
     $$
  8. Vérifier cette relation pour $C_4$ et $C_5$.
indices:
  - |
    Piste générale : un chemin de $O$ à $(n\,;n)$ est un mot de $2n$ lettres contenant $n$ fois $D$ ; il est déterminé par la position de ses $n$ lettres $D$. Pour la réflexion, regarde ce que devient la différence « nombre de $H$ moins nombre de $D$ » après échange des lettres. Pour la caisse, compte les billets de $10$ euros présents dans la caisse.
  - |
    Plus précis : au premier point de contact avec $\Delta$, le chemin a fait un pas $H$ de plus que de pas $D$. Les pas suivants contiennent alors $n - j$ lettres $D$ et $n - j - 1$ lettres $H$ pour un certain $j$ ; après échange, ils en contiennent $n - j - 1$ et $n - j$. En C, un bon chemin qui revient pour la première fois en $(k + 1\,;k + 1)$ commence par $D$, finit ce morceau par $H$, et ne touche pas la diagonale entre les deux.
correction: |
  > **1. Démarche.** Un chemin est un mot de $2n$ lettres formé de $n$ lettres $D$ et $n$ lettres $H$ : il suffit de choisir les positions des lettres $D$.

  Pour aller de $(0\,;0)$ à $(n\,;n)$, il faut exactement $n$ pas $D$ et $n$ pas $H$, soit $2n$ pas. Un chemin est entièrement déterminé par l’ensemble des positions de ses pas $D$ parmi les $2n$ positions : c’est une partie à $n$ éléments d’un ensemble à $2n$ éléments. Il y en a $\dbinom{2n}{n}$.

  > **2. Démarche.** On écrit les mots, en vérifiant qu’à chaque instant le nombre de $D$ est au moins égal au nombre de $H$.

  - $n = 1$ : $DH$ seulement ($HD$ passe au-dessus). $C_1 = 1$.
  - $n = 2$ : $DDHH$ et $DHDH$. $C_2 = 2$.
  - $n = 3$ : $DDDHHH$, $DDHDHH$, $DDHHDH$, $DHDDHH$, $DHDHDH$. $C_3 = 5$.

  > **3.a. Démarche.** Le symétrique par rapport à $\Delta$ d’un pas vers la droite est un pas vers le haut, et inversement. On compte ensuite les pas.

  **Étape 1 : effet de la symétrie.** La droite $\Delta$ est parallèle à la droite d’équation $y = x$. La symétrie par rapport à $\Delta$ échange donc les directions horizontale et verticale : l’image d’un pas $D$ est un pas $H$, et inversement. Le premier point de contact est sur $\Delta$, donc il ne bouge pas. Ainsi, la partie transformée est bien le symétrique de l’ancienne, et le nouveau chemin reste continu.

  **Étape 2 : compter les pas avant le contact.** Au premier point de contact $(j\,;\,j + 1)$, le chemin a fait $j$ pas $D$ et $j + 1$ pas $H$.

  **Étape 3 : compter les pas après le contact.** Le chemin de départ a $n$ pas de chaque sorte.

  | | Pas $D$ | Pas $H$ |
  | --- | --- | --- |
  | Avant le contact | $j$ | $j + 1$ |
  | Après le contact, sans échange | $n - j$ | $n - j - 1$ |
  | Après le contact, avec échange | $n - j - 1$ | $n - j$ |
  | Total du nouveau chemin | $n - 1$ | $n + 1$ |

  **Conclusion.** Le nouveau chemin arrive au point $(n - 1\,;\,n + 1)$.

  > **3.b. Démarche.** Un chemin vers $(n - 1\,;n + 1)$ part sous $\Delta$ et finit au-dessus : il la croise forcément. On réfléchit à partir du premier contact et on recompte.

  **Étape 1 : le chemin touche $\Delta$.** Le long d’un chemin, la quantité « nombre de $H$ moins nombre de $D$ » varie de $1$ à chaque pas. Elle vaut $0$ au départ et $(n + 1) - (n - 1) = 2$ à l’arrivée. Elle prend donc la valeur $1$ à un moment : le chemin touche $\Delta$.

  **Étape 2 : échange après le premier contact.** Au premier contact $(j\,;\,j + 1)$, il reste $n - 1 - j$ pas $D$ et $n - j$ pas $H$. Après échange, il reste $n - j$ pas $D$ et $n - 1 - j$ pas $H$.

  **Étape 3 : point d’arrivée.** Le nouveau chemin a

  $$
  j + (n - j) = n \text{ pas } D
  $$

  et

  $$
  (j + 1) + (n - 1 - j) = n \text{ pas } H.
  $$

  **Conclusion.** Le chemin obtenu arrive en $(n\,;\,n)$, et il n’est pas bon puisqu’il touche $\Delta$.

  > **3.c. Démarche.** Les deux opérations sont réciproques l’une de l’autre : elles font la même chose au même premier point de contact. C’est une bijection, donc les deux ensembles ont le même nombre d’éléments.

  **Étape 1 : une bijection.** Les deux opérations ne modifient pas le chemin avant son premier contact avec $\Delta$ : ce point est donc le même avant et après. Si l’on échange deux fois les lettres après ce point, on retrouve le chemin de départ. On a donc une bijection entre :

  - les chemins de $O$ à $(n\,;\,n)$ qui ne sont pas bons ;
  - tous les chemins de $O$ à $(n - 1\,;\,n + 1)$.

  **Étape 2 : dénombrement.** Les chemins de $O$ à $(n - 1\,;\,n + 1)$ ont $2n$ pas, dont $n + 1$ pas $H$ : il y en a $\dbinom{2n}{n + 1}$. C’est aussi le nombre de chemins de $O$ à $(n\,;\,n)$ qui ne sont pas bons. Sur un total de $\dbinom{2n}{n}$ chemins, il reste

  $$
  C_n = \binom{2n}{n} - \binom{2n}{n + 1}.
  $$

  **Étape 3 : relier les deux coefficients binomiaux.** On utilise $(n + 1)! = (n + 1) \times n!$ et $(n - 1)! = \dfrac{n!}{n}$ :

  $$
  \begin{aligned}
  \binom{2n}{n + 1} &= \frac{(2n)!}{(n + 1)!\,(n - 1)!} \\
  &= \frac{n}{n + 1} \times \frac{(2n)!}{n!\,n!} \\
  &= \frac{n}{n + 1}\binom{2n}{n}.
  \end{aligned}
  $$

  **Étape 4 : conclusion.**

  $$
  \begin{aligned}
  C_n &= \binom{2n}{n}\left(1 - \frac{n}{n + 1}\right) \\
  &= \frac{1}{n + 1}\binom{2n}{n}.
  \end{aligned}
  $$

  *Vérification :* on retrouve $C_1 = \dfrac{2}{2} = 1$, $C_2 = \dfrac{6}{3} = 2$ et $C_3 = \dfrac{20}{4} = 5$.

  > **4. Démarche.** Application de la formule.

  On remplace $n$ par $4$, $5$ et $6$ dans $C_n = \dfrac{1}{n + 1}\dbinom{2n}{n}$ :

  $$
  \begin{aligned}
  C_4 &= \frac{1}{5}\binom{8}{4} \\
  &= \frac{70}{5} \\
  &= 14,
  \end{aligned}
  $$

  $$
  \begin{aligned}
  C_5 &= \frac{1}{6}\binom{10}{5} \\
  &= \frac{252}{6} \\
  &= 42,
  \end{aligned}
  $$

  $$
  \begin{aligned}
  C_6 &= \frac{1}{7}\binom{12}{6} \\
  &= \frac{924}{7} \\
  &= 132.
  \end{aligned}
  $$

  > **5. Démarche.** On suit le contenu de la caisse en billets de $10$ euros : il augmente de $1$ à chaque pas $D$ et diminue de $1$ à chaque pas $H$.

  **Étape 1 : ce qui change dans la caisse.**

  - Un spectateur qui paie avec $10$ euros (pas $D$) ne demande pas de monnaie : la caisse gagne un billet de $10$.
  - Un spectateur qui paie avec $20$ euros (pas $H$) doit recevoir $10$ euros : la caisse perd un billet de $10$. Les billets de $20$ ne servent jamais à rendre la monnaie.

  Après les premiers spectateurs, la caisse contient donc un nombre de billets de $10$ égal au nombre de $D$ moins le nombre de $H$.

  **Étape 2 : quand la caissière peut-elle rendre la monnaie ?** Elle peut servir un spectateur qui paie avec $20$ euros si et seulement s’il y a au moins $1$ billet de $10$ juste avant lui, c’est-à-dire au moins $0$ juste après.

  **Conclusion.** Elle peut servir tout le monde si et seulement si, à chaque instant, le nombre de $D$ est supérieur ou égal au nombre de $H$. C’est exactement la définition d’un bon chemin.

  > **6. Démarche.** Situation d’équiprobabilité : nombre de cas favorables sur nombre de cas possibles.

  Les files possibles correspondent aux $\dbinom{2n}{n}$ chemins, tous équiprobables, et les files favorables aux $C_n$ bons chemins. La probabilité cherchée est :

  $$
  \frac{C_n}{\binom{2n}{n}} = \frac{1}{n + 1}.
  $$

  Pour $n = 5$ : $\dfrac{42}{252} = \dfrac{1}{6}$. Il y a seulement une chance sur six que tout se passe bien : mieux vaut prévoir de la monnaie !

  > **7. Démarche.** On coupe le bon chemin au premier retour sur la diagonale. Le premier morceau, sans ses deux pas extrêmes, est un bon chemin décalé ; le second est un bon chemin quelconque.

  Soit un bon chemin de $O$ à $(n + 1\,;\,n + 1)$, dont le premier retour sur la diagonale a lieu en $(k + 1\,;\,k + 1)$. On le coupe en deux à cet endroit.

  **Étape 1 : le premier morceau.**

  - Son premier pas est $D$ : un pas $H$ le ferait passer au-dessus de la diagonale.
  - Son dernier pas, qui arrive en $(k + 1\,;\,k + 1)$, est $H$ : sinon il viendrait de $(k\,;\,k + 1)$, au-dessus de la diagonale.
  - Entre ces deux pas, le chemin va de $(1\,;\,0)$ à $(k + 1\,;\,k)$ sans toucher la diagonale : il reste sur la droite $y = x - 1$ ou en dessous.

  Si on le translate du vecteur de coordonnées $(-1\,;\,0)$, on obtient un bon chemin de $O$ à $(k\,;\,k)$. Il y a donc $C_k$ possibilités (une seule, le chemin vide, si $k = 0$).

  **Étape 2 : le second morceau.** Il va de $(k + 1\,;\,k + 1)$ à $(n + 1\,;\,n + 1)$ sans passer au-dessus de la diagonale. À une translation près, c’est un bon chemin de $O$ à $(n - k\,;\,n - k)$ : il y a $C_{n-k}$ possibilités.

  **Étape 3 : principe multiplicatif.** Inversement, tout choix de ces deux morceaux donne un bon chemin dont le premier retour est en $(k + 1\,;\,k + 1)$. Il y a donc $C_k\,C_{n-k}$ chemins de ce type.

  **Étape 4 : principe additif.** Chaque bon chemin a un unique premier retour, qui correspond à un unique $k$ entre $0$ et $n$. On additionne ces cas, qui s’excluent :

  $$
  C_{n+1} = \sum_{k=0}^{n} C_k\,C_{n-k}.
  $$

  > **8. Démarche.** Calcul avec $C_0 = 1$, $C_1 = 1$, $C_2 = 2$, $C_3 = 5$, $C_4 = 14$.

  On applique la formule de la question 7 avec $n = 3$, puis avec $n = 4$.

  **Étape 1 : $C_4$.**

  $$
  \begin{aligned}
  C_4 &= C_0C_3 + C_1C_2 + C_2C_1 + C_3C_0 \\
  &= 5 + 2 + 2 + 5 \\
  &= 14.
  \end{aligned}
  $$

  **Étape 2 : $C_5$.**

  $$
  \begin{aligned}
  C_5 &= C_0C_4 + C_1C_3 + C_2C_2 + C_3C_1 + C_4C_0 \\
  &= 14 + 5 + 4 + 5 + 14 \\
  &= 42.
  \end{aligned}
  $$

  **Conclusion.** On retrouve les valeurs de la question 4.

  **À retenir.** Pour compter les objets qui ne vérifient pas une condition, on cherche une bijection avec un ensemble que l’on sait compter : ici, la réflexion après le premier contact avec une droite interdite. Une décomposition selon le premier instant où quelque chose se produit donne une relation de récurrence (principe additif, puis multiplicatif).
---
