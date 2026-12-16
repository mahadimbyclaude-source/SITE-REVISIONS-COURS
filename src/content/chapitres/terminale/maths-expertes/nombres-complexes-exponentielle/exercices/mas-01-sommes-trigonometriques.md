---
titre: Des sommes de cosinus
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - nombres-complexes-exponentielle
  - Suites (Première)
ordre: 1
enonce: |
  Soit $n$ un entier naturel non nul et $x$ un réel. On veut calculer
  $$
  C_n(x) = \sum_{k=0}^{n} \cos(kx) = 1 + \cos x + \cos(2x) + \cdots + \cos(nx).
  $$

  **Partie A. La technique de l’angle moitié**

  1. Montrer que, pour tout réel $\theta$, $\mathrm{e}^{\mathrm{i}\theta} - 1 = 2\mathrm{i}\sin\left(\dfrac{\theta}{2}\right)\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}$, et que $1 + \mathrm{e}^{\mathrm{i}\theta} = 2\cos\left(\dfrac{\theta}{2}\right)\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}$.

  **Partie B. Une somme géométrique**

  On suppose dans cette partie que $x$ n’est pas un multiple de $2\pi$.

  2. Montrer que $C_n(x)$ est la partie réelle de $S = \displaystyle\sum_{k=0}^{n} \mathrm{e}^{\mathrm{i}kx}$, puis que
     $$
     S = \frac{\mathrm{e}^{\mathrm{i}(n+1)x} - 1}{\mathrm{e}^{\mathrm{i}x} - 1}.
     $$
  3. À l’aide de la question 1, en déduire que
     $$
     C_n(x) = \frac{\sin\left(\frac{(n+1)x}{2}\right)\cos\left(\frac{nx}{2}\right)}{\sin\left(\frac{x}{2}\right)}.
     $$
  4. Que vaut $C_n(x)$ lorsque $x$ est un multiple de $2\pi$ ?
  5. **Application.** On pose $x = \dfrac{2\pi}{2n + 1}$. Montrer que $\sin\left(\dfrac{(n+1)x}{2}\right) = \sin\left(\dfrac{nx}{2}\right)$, puis que
     $$
     \sum_{k=1}^{n} \cos\left(\frac{2k\pi}{2n + 1}\right) = -\frac{1}{2}.
     $$
     Retrouver ainsi la valeur de $\cos\dfrac{2\pi}{5} + \cos\dfrac{4\pi}{5}$.

  **Partie C. Avec des coefficients binomiaux**

  6. À l’aide de la formule du binôme et de la question 1, montrer que, pour tout réel $x$,
     $$
     \sum_{k=0}^{n} \binom{n}{k}\cos(kx) = 2^n\cos^n\left(\frac{x}{2}\right)\cos\left(\frac{nx}{2}\right).
     $$
  7. En déduire la valeur de $\displaystyle\sum_{k=0}^{n} \binom{n}{k}\cos\left(\frac{k\pi}{2}\right)$ pour $n = 4$ et $n = 6$, et vérifier le premier résultat en écrivant la somme.
indices:
  - |
    Piste générale : mets $\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}$ en facteur dans $\mathrm{e}^{\mathrm{i}\theta} - 1$ et utilise les formules d’Euler. La somme $S$ est géométrique de raison $q = \mathrm{e}^{\mathrm{i}x} \neq 1$ ; on a toujours $1 + q + \cdots + q^n = \dfrac{q^{n+1} - 1}{q - 1}$ pour un complexe $q \neq 1$.
  - |
    Plus précis : $S = \dfrac{\sin\left(\frac{(n+1)x}{2}\right)}{\sin\left(\frac{x}{2}\right)}\,\mathrm{e}^{\mathrm{i}\frac{nx}{2}}$. Pour l’application, $\dfrac{(n+1)x}{2} = \pi - \dfrac{nx}{2}$, et $2\sin a\cos a = \sin(2a)$. Pour la partie C, $\displaystyle\sum \binom{n}{k}\mathrm{e}^{\mathrm{i}kx} = \left(1 + \mathrm{e}^{\mathrm{i}x}\right)^n$.
correction: |
  > **1. Démarche.** On factorise par $\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}$, puis on reconnaît les formules d’Euler $\mathrm{e}^{\mathrm{i}a} - \mathrm{e}^{-\mathrm{i}a} = 2\mathrm{i}\sin a$ et $\mathrm{e}^{\mathrm{i}a} + \mathrm{e}^{-\mathrm{i}a} = 2\cos a$.

  $$
  \mathrm{e}^{\mathrm{i}\theta} - 1 = \mathrm{e}^{\mathrm{i}\frac{\theta}{2}}\left(\mathrm{e}^{\mathrm{i}\frac{\theta}{2}} - \mathrm{e}^{-\mathrm{i}\frac{\theta}{2}}\right) = 2\mathrm{i}\sin\left(\frac{\theta}{2}\right)\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}, \qquad 1 + \mathrm{e}^{\mathrm{i}\theta} = \mathrm{e}^{\mathrm{i}\frac{\theta}{2}}\left(\mathrm{e}^{-\mathrm{i}\frac{\theta}{2}} + \mathrm{e}^{\mathrm{i}\frac{\theta}{2}}\right) = 2\cos\left(\frac{\theta}{2}\right)\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}.
  $$

  > **2. Démarche.** La partie réelle d’une somme est la somme des parties réelles ; la somme $S$ est géométrique de raison $\mathrm{e}^{\mathrm{i}x}$.

  $\operatorname{Re}\left(\mathrm{e}^{\mathrm{i}kx}\right) = \cos(kx)$, donc $\operatorname{Re}(S) = C_n(x)$. De plus $\mathrm{e}^{\mathrm{i}kx} = \left(\mathrm{e}^{\mathrm{i}x}\right)^k$ : $S$ est la somme des $n + 1$ premiers termes d’une suite géométrique de raison $q = \mathrm{e}^{\mathrm{i}x}$. Comme $x$ n’est pas un multiple de $2\pi$, $q \neq 1$, et

  $$
  S = \frac{q^{n+1} - 1}{q - 1} = \frac{\mathrm{e}^{\mathrm{i}(n+1)x} - 1}{\mathrm{e}^{\mathrm{i}x} - 1}.
  $$

  > **3. Démarche.** On applique la question 1 au numérateur ($\theta = (n+1)x$) et au dénominateur ($\theta = x$), on simplifie, puis on prend la partie réelle.

  $$
  S = \frac{2\mathrm{i}\sin\left(\frac{(n+1)x}{2}\right)\mathrm{e}^{\mathrm{i}\frac{(n+1)x}{2}}}{2\mathrm{i}\sin\left(\frac{x}{2}\right)\mathrm{e}^{\mathrm{i}\frac{x}{2}}} = \frac{\sin\left(\frac{(n+1)x}{2}\right)}{\sin\left(\frac{x}{2}\right)}\,\mathrm{e}^{\mathrm{i}\frac{nx}{2}}.
  $$

  ($\sin\frac{x}{2} \neq 0$ car $x$ n’est pas un multiple de $2\pi$.) Le quotient des sinus est réel, et $\operatorname{Re}\left(\mathrm{e}^{\mathrm{i}\frac{nx}{2}}\right) = \cos\left(\dfrac{nx}{2}\right)$, d’où la formule.

  > **4. Démarche.** Si $x = 2m\pi$, chaque cosinus vaut $1$.

  Si $x = 2m\pi$ avec $m$ entier, $\cos(kx) = \cos(2km\pi) = 1$ pour tout $k$, donc $C_n(x) = n + 1$.

  > **5. Démarche.** Avec $x = \dfrac{2\pi}{2n + 1}$, les angles $\dfrac{(n+1)x}{2}$ et $\dfrac{nx}{2}$ sont supplémentaires ; on transforme ensuite le produit $\sin\cos$ avec $2\sin a\cos a = \sin(2a)$.

  $\dfrac{(n+1)x}{2} + \dfrac{nx}{2} = \dfrac{(2n+1)x}{2} = \pi$, donc $\sin\left(\dfrac{(n+1)x}{2}\right) = \sin\left(\pi - \dfrac{nx}{2}\right) = \sin\left(\dfrac{nx}{2}\right)$. En notant $a = \dfrac{nx}{2}$ :

  $$
  C_n(x) = \frac{\sin a\cos a}{\sin\left(\frac{x}{2}\right)} = \frac{\sin(2a)}{2\sin\left(\frac{x}{2}\right)}, \qquad \text{avec} \qquad 2a = nx = \pi - \frac{x}{2}.
  $$

  Donc $\sin(2a) = \sin\left(\dfrac{x}{2}\right)$, et $C_n(x) = \dfrac{1}{2}$. On retire le terme $k = 0$, égal à $1$ :

  $$
  \sum_{k=1}^{n} \cos\left(\frac{2k\pi}{2n + 1}\right) = \frac{1}{2} - 1 = -\frac{1}{2}.
  $$

  Pour $n = 2$ : $\cos\dfrac{2\pi}{5} + \cos\dfrac{4\pi}{5} = -\dfrac{1}{2}$.

  > **6. Démarche.** On reconnaît le développement de $\left(1 + \mathrm{e}^{\mathrm{i}x}\right)^n$, on le calcule avec la question 1, puis on prend la partie réelle.

  D’après la formule du binôme, $\displaystyle\sum_{k=0}^{n} \binom{n}{k}\mathrm{e}^{\mathrm{i}kx} = \left(1 + \mathrm{e}^{\mathrm{i}x}\right)^n$. Avec la question 1 :

  $$
  \left(1 + \mathrm{e}^{\mathrm{i}x}\right)^n = \left(2\cos\left(\frac{x}{2}\right)\mathrm{e}^{\mathrm{i}\frac{x}{2}}\right)^n = 2^n\cos^n\left(\frac{x}{2}\right)\mathrm{e}^{\mathrm{i}\frac{nx}{2}}.
  $$

  Les coefficients binomiaux et $2^n\cos^n\left(\frac{x}{2}\right)$ sont réels : en prenant la partie réelle, on obtient la formule.

  > **7. Démarche.** On applique la formule avec $x = \dfrac{\pi}{2}$, puis on vérifie en écrivant la somme terme à terme.

  Avec $x = \dfrac{\pi}{2}$ : $\cos\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$, donc $2^n\cos^n\left(\dfrac{\pi}{4}\right) = 2^n \times \dfrac{1}{2^{\frac{n}{2}}} = 2^{\frac{n}{2}}$, et la somme vaut $2^{\frac{n}{2}}\cos\left(\dfrac{n\pi}{4}\right)$.

  - $n = 4$ : $4\cos\pi = -4$.
  - $n = 6$ : $8\cos\dfrac{3\pi}{2} = 0$.

  Vérification pour $n = 4$ : les $\cos\left(\frac{k\pi}{2}\right)$ valent $1$, $0$, $-1$, $0$, $1$ pour $k = 0, \ldots, 4$, donc la somme vaut $1 - \dbinom{4}{2} + 1 = 1 - 6 + 1 = -4$.

  **À retenir.** Pour calculer une somme de cosinus, on l’écrit comme la partie réelle d’une somme d’exponentielles complexes (géométrique, ou binomiale), puis on factorise par l’angle moitié : $\mathrm{e}^{\mathrm{i}\theta} - 1 = 2\mathrm{i}\sin\left(\frac{\theta}{2}\right)\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}$ et $1 + \mathrm{e}^{\mathrm{i}\theta} = 2\cos\left(\frac{\theta}{2}\right)\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}$.
---
