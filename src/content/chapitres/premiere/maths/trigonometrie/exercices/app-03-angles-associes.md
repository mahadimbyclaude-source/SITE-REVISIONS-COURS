---
titre: Angles associés
type: application
notion: Angles associés
difficulte: Facile
ordre: 3

enonce: |
  1. Calculer $\cos\dfrac{7\pi}{6}$ et $\sin\dfrac{7\pi}{6}$.
  2. Calculer $\cos\dfrac{11\pi}{6}$ et $\sin\dfrac{11\pi}{6}$.

indices:
  - |
    Piste générale : écris $\dfrac{7\pi}{6} = \pi + \dfrac{\pi}{6}$ et $\dfrac{11\pi}{6} = 2\pi - \dfrac{\pi}{6}$.
  - |
    Plus précis : $\cos(\pi + x) = -\cos x$ et $\sin(\pi + x) = -\sin x$. Pour $2\pi - x$, utilise la parité : $\cos(2\pi - x) = \cos(-x) = \cos x$ et $\sin(2\pi - x) = -\sin x$.

correction: |
  > **1. Démarche.** On décompose l’angle : $\dfrac{7\pi}{6} = \dfrac{6\pi}{6} + \dfrac{\pi}{6} = \pi + \dfrac{\pi}{6}$. Ajouter $\pi$, c’est faire un demi-tour : le point obtenu est le symétrique par rapport à l’origine, donc le cosinus et le sinus changent tous les deux de signe.

  On utilise $\cos(\pi + x) = -\cos x$ et $\sin(\pi + x) = -\sin x$ :

  $$
  \begin{aligned}
  \cos\frac{7\pi}{6} &= \cos\left(\pi + \frac{\pi}{6}\right) \\
  &= -\cos\frac{\pi}{6} \\
  &= -\frac{\sqrt{3}}{2} \\
  \sin\frac{7\pi}{6} &= \sin\left(\pi + \frac{\pi}{6}\right) \\
  &= -\sin\frac{\pi}{6} \\
  &= -\frac{1}{2}
  \end{aligned}
  $$

  > **2. Démarche.** L’angle est proche d’un tour complet : $\dfrac{11\pi}{6} = \dfrac{12\pi}{6} - \dfrac{\pi}{6} = 2\pi - \dfrac{\pi}{6}$. Un tour complet ne change pas le point, donc $\dfrac{11\pi}{6}$ et $-\dfrac{\pi}{6}$ donnent le même point.

  On utilise ensuite $\cos(-x) = \cos x$ et $\sin(-x) = -\sin x$ :

  $$
  \begin{aligned}
  \cos\frac{11\pi}{6} &= \cos\left(-\frac{\pi}{6}\right) \\
  &= \cos\frac{\pi}{6} \\
  &= \frac{\sqrt{3}}{2} \\
  \sin\frac{11\pi}{6} &= \sin\left(-\frac{\pi}{6}\right) \\
  &= -\sin\frac{\pi}{6} \\
  &= -\frac{1}{2}
  \end{aligned}
  $$

  *Vérification des signes :* le point de $\dfrac{7\pi}{6}$ est en bas à gauche (deux coordonnées négatives) et celui de $\dfrac{11\pi}{6}$ est en bas à droite (abscisse positive, ordonnée négative).

  **À retenir.** On cherche toujours le multiple de $\pi$ le plus proche : $\pi - x$, $\pi + x$ ou $2\pi - x$. Placer le point sur le cercle permet de contrôler les deux signes.
---
